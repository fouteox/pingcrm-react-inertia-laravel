#!/usr/bin/env bash

# The Build workflow publishes no image when a merged pull request only
# touches the paths that its `paths` filter leaves out. This check proves that
# such a path cannot change the image: .dockerignore keeps it out of the build
# context, and neither build workflow reads it.

set -Eeuo pipefail

trigger=${1:-.github/workflows/build.yml}
builder=${2:-.github/workflows/build-image.yml}
dockerignore=${3:-.dockerignore}

fail() {
    printf 'verify-build-paths: %s\n' "$*" >&2
    exit 1
}

# The filter of the pull_request trigger, in order: `!pattern` leaves a path
# out, a later `pattern` brings it back.
patterns=$(awk '
    /^    paths:[[:space:]]*$/ { inside = 1; next }
    inside && /^      - / {
        sub(/^      - /, "")
        gsub(/^'\''|'\''$/, "")
        print
        next
    }
    inside && !/^[[:space:]]*(#.*)?$/ { exit }
' "$trigger")
[[ -n "$patterns" ]] || fail "$trigger has no paths filter on its pull_request trigger"
[[ $(head -n 1 <<<"$patterns") == '**' ]] || fail "the paths filter must start from '**'"

out_of_context() {
    grep -qxF -- "$1" "$dockerignore" || grep -qxF -- "$1/" "$dockerignore"
}

# Docker keeps the last rule that matches a path or one of its parents: any
# `!` rule wider than one existing file could bring a path left out below back
# into the build context, whatever its place in the file.
while IFS= read -r exception; do
    exception=${exception#!}
    exception=${exception#/}
    [[ "$exception" != *[*?[]* ]] || fail "$dockerignore: !$exception is a pattern, only one exact file may be an exception"
    [[ -f "$exception" && ! -L "$exception" ]] || fail "$dockerignore: !$exception is not an existing regular file"
    [[ "$exception" != *.md ]] || fail "$dockerignore: !$exception brings a Markdown file back into the build context"
done < <(grep '^!' "$dockerignore" || true)

kept=()
left_out=()
while IFS= read -r pattern; do
    case "$pattern" in
        '**') ;;
        '!**/*.md')
            out_of_context '**/*.md' || fail "$dockerignore does not exclude **/*.md"
            ;;
        '!'*'/**')
            directory=${pattern#!}
            directory=${directory%/\*\*}
            [[ "$directory" != *[*?[]* ]] || fail "unsupported pattern $pattern"
            out_of_context "$directory" || fail "$dockerignore does not exclude $directory, left out by $pattern"
            if grep -qE "^!/?${directory//./\\.}(/|$)" "$dockerignore"; then
                fail "$dockerignore brings part of $directory back into the build context"
            fi
            left_out+=("$directory")
            ;;
        '!'*) fail "no proof for $pattern: only a directory or **/*.md may be left out" ;;
        *)
            [[ "$pattern" != *[*?[]* ]] || fail "only an exact file may be brought back, not $pattern"
            [[ -f "$pattern" ]] || fail "$pattern, brought back by the filter, does not exist"
            kept+=("$pattern")
            ;;
    esac
done <<<"$patterns"

is_kept() {
    local candidate
    for candidate in "${kept[@]}"; do
        [[ "$candidate" == "$1" ]] && return 0
    done
    return 1
}

# The build workflows themselves decide how the image is built.
for workflow in "$trigger" "$builder"; do
    is_kept "$workflow" || fail "$workflow must stay in the paths filter"
done

# Whatever they read from a directory left out must be brought back too. A
# path that continues a URL or another path is not a file of this repository.
for workflow in "$trigger" "$builder"; do
    for directory in "${left_out[@]}"; do
        while IFS= read -r reference; do
            [[ -n "$reference" ]] || continue
            is_kept "$reference" || fail "$workflow reads $reference, which the paths filter leaves out"
        done < <(
            awk '!/^      - /' "$workflow" |
                grep -oE "(^|[^A-Za-z0-9_./-])(\\./)?${directory//./\\.}/[A-Za-z0-9_./-]+" |
                sed -E 's/^[^A-Za-z0-9_.-]//; s/^\.\///' | sort -u
        )
    done
done

# GitHub stops reading a diff after 3,000 files: past that, the filter would
# skip the build although a later file of the pull request enters the image.
max_changed_files=3000
if [[ -n "${PULL_REQUEST_CHANGED_FILES:-}" ]]; then
    [[ "$PULL_REQUEST_CHANGED_FILES" =~ ^[0-9]+$ ]] || fail "PULL_REQUEST_CHANGED_FILES is not a number"
    if ((PULL_REQUEST_CHANGED_FILES > max_changed_files)); then
        fail "this pull request changes $PULL_REQUEST_CHANGED_FILES files: past $max_changed_files, GitHub no longer applies the build filter to all of them. Split it."
    fi
fi

printf 'verify-build-paths: %d paths kept, %d directories left out, all outside the image.\n' \
    "${#kept[@]}" "${#left_out[@]}"
