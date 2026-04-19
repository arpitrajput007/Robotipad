#!/bin/bash
for i in 1 2 3 4 5 6 7 8; do
  echo "=== outer $i ==="
  timeout 120 python /app/scripts/generate_robot.py 2>&1 | tail -6
  if [ -f /app/frontend/public/robot-mascot.png ] && [ -s /app/frontend/public/robot-mascot.png ]; then
    echo "DONE size=$(stat -c%s /app/frontend/public/robot-mascot.png)"
    exit 0
  fi
  sleep 4
done
echo "FAIL after retries"
