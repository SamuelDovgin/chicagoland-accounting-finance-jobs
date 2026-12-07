#!/bin/sh
# Refuses a commit that would publish anything identifying the candidate.
# Reads the strings to look for from private/identifiers.txt (one per line; that file is never committed)
# and checks every file staged for commit. Installed as .git/hooks/pre-commit by tools/install-hooks.sh.
#
#   sh tools/check-private.sh         check what is staged (this is what the hook runs)
#   sh tools/check-private.sh --all   check every file git would publish, staged or not
root=$(git rev-parse --show-toplevel) || exit 1
cd "$root" || exit 1
fail=0
if [ "$1" = "--all" ]; then
  names() { git ls-files -co --exclude-standard; }
  what="files in the repository"
else
  names() { git diff --cached --name-only --diff-filter=ACMR; }
  what="staged files"
fi

# 1. nothing from private/ may ever be staged
if names | grep -q '^private/'; then
  echo "check-private: files under private/ would be published. Unstage them (git restore --staged private/) and keep private/ in .gitignore."
  fail=1
fi

# 2. no staged file may contain an identifying string
list="private/identifiers.txt"
if [ -f "$list" ]; then
  files=$(names)
  if [ -n "$files" ]; then
    grep -v '^#' "$list" | grep -v '^[[:space:]]*$' > "${TMPDIR:-/tmp}/check-private.$$"
    hits=$(echo "$files" | tr '\n' '\0' | xargs -0 grep -I -l -i -F -f "${TMPDIR:-/tmp}/check-private.$$" 2>/dev/null)
    rm -f "${TMPDIR:-/tmp}/check-private.$$"
    if [ -n "$hits" ]; then
      echo "check-private: these $what contain text listed in private/identifiers.txt:"
      echo "$hits" | sed 's/^/  /'
      fail=1
    fi
  fi
else
  echo "check-private: private/identifiers.txt not found, so identifying text was not checked."
fi
[ "$fail" -eq 0 ] || { echo "Stopped: fix the files above before committing."; exit 1; }
[ "$1" = "--all" ] && echo "check-private: no identifying text in the $(names | wc -l | tr -d ' ') $what."
exit 0
