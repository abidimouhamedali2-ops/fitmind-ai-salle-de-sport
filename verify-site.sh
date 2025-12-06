#!/bin/bash
echo "🔍 FitMind AI - Site Verification"
echo "=================================="
echo ""
echo "Testing http://localhost:3000..."
echo ""

# Test home page
response=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000)
if [ "$response" = "200" ]; then
    echo "✅ Home page: HTTP $response OK"
    
    # Check for content
    content=$(curl -s http://localhost:3000)
    if echo "$content" | grep -q "Transformez"; then
        echo "✅ Hero content: Found 'Transformez'"
    fi
    if echo "$content" | grep -q "FitMind"; then
        echo "✅ Branding: Found 'FitMind'"
    fi
    if echo "$content" | grep -q "PremiumHeader\|navigation"; then
        echo "✅ Navigation: Present"
    fi
else
    echo "❌ Home page: HTTP $response"
fi

echo ""
echo "✅ Site verification complete!"
