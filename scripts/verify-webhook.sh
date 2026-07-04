#!/usr/bin/env bash
# verify-webhook.sh - compute HMAC signature for testing

if [ -z "$1" ] || [ -z "$2" ]; then
  echo "Usage: $0 <raw-body-file> <signing-secret>"
  exit 1
fi

RAW=$(cat "$1")
SECRET="$2"
python3 - <<PY
import hmac, hashlib, sys
raw = open('$1','rb').read()
secret = '$SECRET'.encode('utf-8')
mac = hmac.new(secret, raw, hashlib.sha256).hexdigest()
print(mac)
PY
