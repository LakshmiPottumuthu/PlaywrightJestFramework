#!/usr/bin/env sh

# Test script for Git hooks
echo "🧪 Testing Git hooks manually..."

echo "\n📋 Testing pre-commit hook..."
if ./.husky/pre-commit; then
    echo "✅ Pre-commit hook test passed!"
else
    echo "❌ Pre-commit hook test failed!"
    exit 1
fi

echo "\n📋 Testing pre-push hook..."
if ./.husky/pre-push; then
    echo "✅ Pre-push hook test passed!"
else
    echo "❌ Pre-push hook test failed!"
    exit 1
fi

echo "\n🎉 All hooks tests completed successfully!"