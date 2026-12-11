#!/usr/bin/env bash

# The Build workflow publishes no image when a merged pull request only
# touches the paths that its `paths` filter leaves out. This check proves that
# such a path cannot change the image: .dockerignore keeps it out of the build
# context, Tailwind does not scan it when the assets are built ahead of the
# image, and neither build workflow reads it.

set -Eeuo pipefail

trigger=${1:-.github/workflows/build.yml}
builder=${2:-.github/workflows/build-image.yml}
dockerignore=${3:-.dockerignore}

fail() {
    printf 'verify-build-paths: %s\n' "$*" >&2
    exit 1
}

# The paths filter of the pull_request trigger, and the trigger without it.
in_filter='
    /^    paths:[[:space:]]*$/ { inside = 1; if (!keep) print; next }
    inside && /^      - / { if (keep) { sub(/^      - /, ""); gsub(/^'\''|'\''$/, ""); print } next }
    inside && !/^[[:space:]]*(#.*)?$/ { inside = 0 }
    !keep { print }
'
patterns=()
while IFS= read -r pattern; do
    patterns+=("$pattern")
done < <(awk -v keep=1 "$in_filter" "$trigger")
[[ ${#patterns[@]} -gt 0 ]] || fail "$trigger has no paths filter on its pull_request trigger"
[[ ${patterns[0]} == '**' ]] || fail "the paths filter must start from '**'"

# Docker reads .dockerignore after trimming each line, dropping comments and
# cleaning the path: the rules are compared in that form.
rules=()
while IFS= read -r rule; do
    rule=${rule#"${rule%%[![:space:]]*}"}
    rule=${rule%"${rule##*[![:space:]]}"}
    [[ -n "$rule" && "$rule" != '#'* ]] || continue
    negated=
    if [[ "$rule" == '!'* ]]; then
        negated='!'
        rule=${rule#!}
        rule=${rule#"${rule%%[![:space:]]*}"}
    fi
    while [[ "$rule" == ./* || "$rule" == /* ]]; do
        rule=${rule#./}
        rule=${rule#/}
    done
    while [[ "$rule" == */ ]]; do
        rule=${rule%/}
    done
    rules+=("$negated$rule")
done <"$dockerignore"

out_of_context() {
    local rule
    for rule in "${rules[@]}"; do
        [[ "$rule" == "$1" ]] && return 0
    done
    return 1
}

# What the filter leaves out, with the proof that .dockerignore excludes it.
left_out=()
markdown_left_out=
for pattern in "${patterns[@]}"; do
    case "$pattern" in
        '**') ;;
        '!**/*.md')
            out_of_context '**/*.md' || fail "$dockerignore does not exclude **/*.md"
            markdown_left_out=1
            ;;
        '!'*'/**')
            directory=${pattern#!}
            directory=${directory%/\*\*}
            [[ "$directory" =~ ^[A-Za-z0-9_.-]+$ ]] || fail "unsupported pattern $pattern"
            out_of_context "$directory" || fail "$dockerignore does not exclude $directory, left out by $pattern"
            left_out+=("$directory")
            ;;
        '!'*) fail "no proof for $pattern: only a top-level directory or **/*.md may be left out" ;;
        *)
            [[ "$pattern" =~ ^[A-Za-z0-9_./-]+$ ]] || fail "only an exact file may be brought back, not $pattern"
            [[ -f "$pattern" ]] || fail "$pattern, brought back by the filter, does not exist"
            ;;
    esac
done

# Docker keeps the last rule that matches a path or one of its parents: any
# `!` rule wider than one existing file could bring a path left out above back
# into the build context, whatever its place in the file.
for rule in "${rules[@]}"; do
    [[ "$rule" == '!'* ]] || continue
    exception=${rule#!}
    [[ "$exception" =~ ^[A-Za-z0-9_./-]+$ && "$exception" != *..* ]] ||
        fail "$dockerignore: !$exception is a pattern, only one exact file may be an exception"
    [[ -f "$exception" && ! -L "$exception" ]] || fail "$dockerignore: !$exception is not an existing regular file"
    [[ "$exception" != *.md ]] || fail "$dockerignore: !$exception brings a Markdown file back into the build context"
    for directory in "${left_out[@]}"; do
        [[ "$exception" != "$directory"/* ]] ||
            fail "$dockerignore: !$exception brings part of $directory back into the build context"
    done
done

# The workflow builds the assets before the image, where .dockerignore does not
# apply, and Tailwind collects class names from every file of the repository
# that .gitignore does not hide. Each stylesheet that imports Tailwind must
# take the paths left out above out of that scan with `@source not`.
while IFS= read -r stylesheet; do
    [[ -n "$stylesheet" ]] || continue
    to_root=
    parent=$(dirname "$stylesheet")
    while [[ "$parent" != . ]]; do
        to_root=../$to_root
        parent=$(dirname "$parent")
    done
    sources=$(perl -0pe 's{("(?:[^"\\]|\\.)*"|\x27(?:[^\x27\\]|\\.)*\x27)|/\*.*?\*/}{$1 // ""}gse' "$stylesheet" | tr ';' '\n' |
        sed -nE "s/^[[:space:]]*@source[[:space:]]+(not[[:space:]]+)?['\"]([^'\"]*)['\"][[:space:]]*$/\1\2/p" |
        sed -E 's/^not[[:space:]]+/!/')
    for directory in "${left_out[@]}"; do
        grep -qxF -- "!$to_root$directory" <<<"$sources" ||
            fail "$stylesheet lets Tailwind read $directory: add @source not '$to_root$directory'"
    done
    if [[ -n "$markdown_left_out" ]]; then
        grep -qxF -- "!$to_root**/*.md" <<<"$sources" ||
            fail "$stylesheet lets Tailwind read Markdown files: add @source not '$to_root**/*.md'"
    fi
    while IFS= read -r source; do
        [[ -n "$source" && "$source" != '!'* ]] || continue
        target=$source
        while [[ "$target" == ./* || "$target" == ../* ]]; do
            target=${target#./}
            target=${target#../}
        done
        [[ "$target" != *.md ]] || fail "$stylesheet: @source '$source' brings Markdown files back into the Tailwind scan"
        for directory in "${left_out[@]}"; do
            [[ "$target" != "$directory" && "$target" != "$directory"/* ]] ||
                fail "$stylesheet: @source '$source' brings $directory back into the Tailwind scan"
        done
    done <<<"$sources"
done < <(
    grep -rlE "^[[:space:]]*@import[[:space:]]+['\"]tailwindcss['\"]" --include='*.css' \
        --exclude-dir=node_modules --exclude-dir=vendor --exclude-dir=.git --exclude-dir=public . |
        sed 's|^\./||' | sort
)

# GitHub applies the patterns in order and keeps the last one that matches.
triggers_build() {
    local path=$1 pattern state=1
    for pattern in "${patterns[@]}"; do
        case "$pattern" in
            '**') state=0 ;;
            '!**/*.md') [[ "$path" == *.md ]] && state=1 ;;
            '!'*'/**')
                pattern=${pattern#!}
                [[ "$path" == "${pattern%/\*\*}"/* ]] && state=1
                ;;
            *) [[ "$path" == "$pattern" ]] && state=0 ;;
        esac
    done
    return "$state"
}

# The build workflows themselves decide how the image is built.
for workflow in "$trigger" "$builder"; do
    triggers_build "$workflow" || fail "a change of $workflow alone would not trigger the build"
done

# Whatever they read from a directory left out must trigger the build too. A
# URL is not a file of this repository; any other mention counts, even at the
# end of a longer path.
for workflow in "$trigger" "$builder"; do
    if [[ "$workflow" == "$trigger" ]]; then
        content=$(awk -v keep=0 "$in_filter" "$workflow")
    else
        content=$(<"$workflow")
    fi
    content=$(sed -E 's#[A-Za-z][A-Za-z0-9+.-]*://[^[:space:]"'\''<>)]*##g' <<<"$content")
    for directory in "${left_out[@]}"; do
        while IFS= read -r reference; do
            [[ -n "$reference" ]] || continue
            # A local action is named by its directory: GitHub runs its action.yml.
            if [[ -d "$reference" && -f "$reference/action.yml" ]]; then
                reference=$reference/action.yml
            fi
            triggers_build "$reference" || fail "$workflow reads $reference, which the paths filter leaves out"
        done < <(
            grep -oE "(^|[^A-Za-z0-9_.-])${directory//./\\.}/[A-Za-z0-9_./-]+" <<<"$content" |
                sed -E 's/^[^A-Za-z0-9_.-]//' | sort -u
        )
    done
    if [[ -n "$markdown_left_out" ]]; then
        while IFS= read -r reference; do
            [[ -n "$reference" ]] || continue
            fail "$workflow reads $reference, a Markdown file that the paths filter leaves out"
        done < <(
            grep -oE "[A-Za-z0-9_./-]+\.md([^A-Za-z0-9_./-]|$)" <<<"$content" |
                sed -E 's/[^A-Za-z0-9_./-]$//' | sort -u
        )
    fi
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

printf 'verify-build-paths: %d directories and Markdown left out, all outside the image.\n' "${#left_out[@]}"
