#!/bin/bash

# FitMind AI - Comprehensive Functionality Test
# This script verifies that all pages and features are working correctly

echo "🧪 FitMind AI - Comprehensive Test Suite"
echo "=========================================="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test counter
PASSED=0
FAILED=0

# Function to test page
test_page() {
    local url=$1
    local name=$2
    local expected=$3
    
    echo -n "Testing $name... "
    
    response=$(curl -s -o /dev/null -w "%{http_code}" "$url" 2>&1)
    
    if [ "$response" = "200" ]; then
        # Check if page contains expected content
        content=$(curl -s "$url" 2>&1)
        if echo "$content" | grep -q "$expected"; then
            echo -e "${GREEN}✅ PASS${NC}"
            ((PASSED++))
        else
            echo -e "${YELLOW}⚠️  WARNING - Page loads but content missing${NC}"
            ((FAILED++))
        fi
    else
        echo -e "${RED}❌ FAIL - HTTP $response${NC}"
        ((FAILED++))
    fi
}

# Wait for server to be ready
echo "⏳ Waiting for server..."
sleep 3

# Test pages
echo ""
echo "📄 Page Load Tests:"
echo "-------------------"
test_page "http://localhost:3000" "Home Page" "FitMind"
test_page "http://localhost:3000/platform" "Platform Page" "Plateforme"
test_page "http://localhost:3000/features" "Features Page" "Fonctionnalités"
test_page "http://localhost:3000/pricing" "Pricing Page" "Prix"
test_page "http://localhost:3000/demo" "Demo/Chat Page" "Chat\|Demo"
test_page "http://localhost:3000/register-unified" "Registration Page" "Créer"

# Test backend (if running)
echo ""
echo "🔌 Backend Tests:"
echo "----------------"
if curl -s http://localhost:8000 > /dev/null 2>&1; then
    echo -e "${GREEN}✅ Backend server is running${NC}"
    ((PASSED++))
else
    echo -e "${YELLOW}⚠️  Backend server not running (optional)${NC}"
fi

# Summary
echo ""
echo "=========================================="
echo "📊 Test Summary:"
echo "   Passed: $PASSED"
echo "   Failed: $FAILED"

if [ $FAILED -eq 0 ]; then
    echo -e "${GREEN}✅ All tests passed!${NC}"
    exit 0
else
    echo -e "${RED}❌ Some tests failed${NC}"
    exit 1
fi
