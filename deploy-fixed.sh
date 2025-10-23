#!/bin/bash

# AI Code Agent - Fixed Deployment Script
echo "🚀 AI Code Agent - Fixed Deployment"
echo "===================================="

# Check if dist directory exists
if [ ! -d "dist" ]; then
    echo "❌ Error: dist directory not found. Running build first..."
    npm run build
fi

# Create deployment package
echo "📦 Creating deployment package..."
cd dist
zip -r ../ai-code-agent-fixed.zip .
cd ..

echo "✅ Deployment package created: ai-code-agent-fixed.zip"

# Create mobile-friendly package
cp ai-code-agent-fixed.zip ai-code-agent-mobile-fixed.zip

echo "✅ Mobile package created: ai-code-agent-mobile-fixed.zip"

# Display file sizes
echo ""
echo "📊 Package sizes:"
ls -lh *.zip | grep -E "(ai-code-agent.*\.zip)"

echo ""
echo "🌐 Deployment Options:"
echo "1. Netlify: https://app.netlify.com/drop"
echo "2. Vercel: https://vercel.com/new"
echo "3. GitHub Pages: Upload to gh-pages branch"
echo ""
echo "📱 Development Server:"
echo "Local: http://localhost:5173"
echo "Remote: https://5173-76fa7cdc-09a8-4cd7-8c44-d36041f13699.proxy.daytona.works"

echo ""
echo "🎉 Ready for deployment!"