#!/bin/bash
# Double-fork to daemonize
cd /home/z/my-project
(
  setsid npx next dev -p 3000 </dev/null >>/home/z/my-project/dev.log 2>&1 &
  echo $! >/tmp/aristial-dev.pid
)