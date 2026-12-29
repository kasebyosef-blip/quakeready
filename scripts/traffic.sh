#!/usr/bin/env bash
# Sends normal and bad requests, about one round per second, for 5 minutes.
URL=${URL:-http://localhost:8080}

for i in $(seq 1 300); do
  curl -s "$URL/health" > /dev/null
  curl -s "$URL/items" > /dev/null
  curl -s -X POST "$URL/check" -H "Content-Type: application/json" \
    -d '{"people":2,"bag":{"water":4,"torch":4}}' > /dev/null

  # Every third round, send a bad request (a family of 0 people).
  if (( i % 3 == 0 )); then
    curl -s -X POST "$URL/check" -H "Content-Type: application/json" \
      -d '{"people":0,"bag":{}}' > /dev/null
  fi
  sleep 1
done
echo "Traffic finished"
