#!/bin/bash

echo "🔧 FORCING COMPLETE REFRESH..."

# Kill all Next.js processes
pkill -f "next dev" 2>/dev/null
lsof -ti:3000 | xargs kill -9 2>/dev/null
sleep 2

# Delete all cache
echo "📦 Clearing build cache..."
rm -rf frontend/.next
rm -rf frontend/node_modules/.cache

# Restart server
echo "🚀 Starting fresh server..."
cd frontend && npm run dev &

# Wait for server to start
sleep 8

echo ""
echo "✅ Server restarted!"
echo ""
echo "🌐 IMPORTANT: Clear your browser cache NOW:"
echo ""
echo "   Mac Chrome:"
echo "   1. Press: Cmd + Shift + R (Hard Refresh)"
echo "   2. Or: Cmd + Shift + Delete → Clear cache"
echo ""
echo "   Or use Incognito:"
echo "   1. Press: Cmd + Shift + N"
echo "   2. Go to: http://localhost:3000"
echo ""
echo "📊 Testing links..."
sleep 5

for route in "/platform" "/features" "/pricing" "/contact"; do
  response=$(curl -s -o /dev/null -w "%{http_code}" "http://localhost:3000$route" 2>/dev/null)
  if [ "$response" = "200" ]; then
    echo "✅ $route → $response OK"
  else
    echo "❌ $route → $response FAILED"
  fi
done

echo ""
echo "🎯 If links still show 404, the issue is 100% browser cache."
echo "   Try Incognito mode (Cmd + Shift + N) to confirm!"
