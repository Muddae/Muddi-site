#!/bin/bash
# Deploy muddi-site static export to the VPS.
# Usage: ./deploy.sh   (run from muddi-site/, after `npm run build`)
set -euo pipefail

VPS="root@37.60.238.73"
KEY="$HOME/.ssh/vps_deploy"
DEST="/var/www/muddi-site"

rsync -avz --delete -e "ssh -i $KEY" out/ "$VPS:$DEST/"
echo "Deployed to $VPS:$DEST"
