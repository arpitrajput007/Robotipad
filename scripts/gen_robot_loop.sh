#!/bin/bash
for i in 1 2 3 4 5 6 7 8 9 10; do
  echo "=== outer attempt $i ==="
  python /app/scripts/generate_robot.py 2>&1 | tail -5
  if [ -f /app/frontend/public/robot-mascot.png ]; then
    echo "SUCCESS"
    break
  fi
  sleep 15
done
