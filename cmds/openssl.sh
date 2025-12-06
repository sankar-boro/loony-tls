#!/bin/bash

rm -rf ./.local/*

openssl req -x509 -new -nodes \
  -config ./config/openssl.conf \
  -keyout server-key.pem \
  -out server-cert.pem \
  -days 365

chmod 600 server-key.pem

mv server-cert.pem ./.local/
mv server-key.pem ./.local/

