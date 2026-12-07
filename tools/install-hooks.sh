#!/bin/sh
# Installs the pre-commit check on this computer. Git hooks are local and are not part of the repository,
# so run this once after cloning: sh tools/install-hooks.sh
root=$(git rev-parse --show-toplevel) || exit 1
printf '#!/bin/sh\nexec sh "%s/tools/check-private.sh"\n' "$root" > "$root/.git/hooks/pre-commit"
chmod +x "$root/.git/hooks/pre-commit"
echo "pre-commit hook installed: commits are checked against private/identifiers.txt"
