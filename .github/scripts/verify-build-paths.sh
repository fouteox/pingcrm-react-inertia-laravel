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

kept=()
left_out=()
while IFS= read -r pattern; do
    case "$pattern" in
        '**') ;;
        '!**/*.md')
            out_of_context '**/*.md' || fail "$dockerignore does not exclude **/*.md"
            if grep -q '^!.*\.md$' "$dockerignore"; then
                fail "$dockerignore brings a Markdown file back into the build context"
            fi
            ;;
        '!'*'/**')
            directory=${pattern#!}
            directory=${directory%/\*\*}
            [[ "$directory" != *[*?[]* ]] || fail "unsupported pattern $pattern"
            out_of_context "$directory" || fail "$dockerignore does not exclude $directory, left out by $pattern"
            if grep -q "^!/\{0,1\}${directory//./\\.}\(/\|$\)" "$dockerignore"; then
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

printf 'verify-build-paths: %d paths kept, %d directories left out, all outside the image.\n' \
    "${#kept[@]}" "${#left_out[@]}"
