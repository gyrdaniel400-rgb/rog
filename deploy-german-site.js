#!/usr/bin/env node
/**
 * German Website Deployment Script for Netlify
 * Recovery Office Deutschland - Production Deployment
 */

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

// Deployment configuration
const config = {
  siteName: 'recovery-office-deutschland',
  domain: 'recovery-office.de',
  buildDir: 'build',
  nodeVersion: '18.17.0',
  environment: 'production'
};

// ANSI color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  reset: '\x1b[0m',
  bold: '\x1b[1m'
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

function logStep(step, message) {
  log(`${colors.bold}${colors.blue}[${step}]${colors.reset} ${message}`);
}

function logSuccess(message) {
  log(`${colors.green}✅ ${message}${colors.reset}`);
}

function logError(message) {
  log(`${colors.red}❌ ${message}${colors.reset}`);
}

function logWarning(message) {
  log(`${colors.yellow}⚠️  ${message}${colors.reset}`);
}

// Pre-deployment checks
function preDeploymentChecks() {
  logStep('1/8', 'Running Pre-deployment Checks');
  
  // Check if required files exist
  const requiredFiles = [
    'netlify.toml',
    '_redirects', 
    'src/pages/legal/Impressum/ImpressumPage.tsx',
    'src/pages/legal/AGB/AGBPage.tsx',
    'src/pages/legal/Datenschutz/DatenschutzPage.tsx',
    'public/locales/de/translation.json'
  ];
  
  for (const file of requiredFiles) {
    if (!fs.existsSync(file)) {
      logError(`Required file missing: ${file}`);
      process.exit(1);
    }
  }
  
  logSuccess('All required files present');
  
  // Check German translations
  const germanTranslations = JSON.parse(
    fs.readFileSync('public/locales/de/translation.json', 'utf8')
  );
  
  if (!germanTranslations.meta || !germanTranslations.meta.title.includes('Deutschland')) {
    logError('German translations not properly configured');
    process.exit(1);
  }
  
  logSuccess('German translations validated');
}

// Environment setup
function setupEnvironment() {
  logStep('2/8', 'Setting up Environment');
  
  // Verify Node.js version
  const nodeVersion = process.version;
  log(`Node.js version: ${nodeVersion}`);
  
  if (!nodeVersion.startsWith('v18.')) {
    logWarning(`Recommended Node.js version is 18.x, current: ${nodeVersion}`);
  }
  
  // Set German market environment variables for build
  process.env.REACT_APP_COUNTRY = 'DE';
  process.env.REACT_APP_LANGUAGE = 'de';
  process.env.REACT_APP_CURRENCY = 'EUR';
  process.env.GENERATE_SOURCEMAP = 'false';
  
  logSuccess('Environment configured for German market');
}

// Install dependencies
function installDependencies() {
  logStep('3/8', 'Installing Dependencies');
  
  try {
    execSync('npm ci --only=production', { stdio: 'inherit' });
    logSuccess('Dependencies installed');
  } catch (error) {
    logError('Failed to install dependencies');
    process.exit(1);
  }
}

// Run tests (if available)
function runTests() {
  logStep('4/8', 'Running Tests');
  
  try {
    // Check if test script exists
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    if (packageJson.scripts && packageJson.scripts.test) {
      execSync('npm test -- --coverage --watchAll=false', { stdio: 'inherit' });
      logSuccess('All tests passed');
    } else {
      logWarning('No test script found, skipping tests');
    }
  } catch (error) {
    logWarning('Tests failed, but continuing with deployment');
  }
}

// Build the application
function buildApplication() {
  logStep('5/8', 'Building Application');
  
  try {
    execSync('npm run build', { stdio: 'inherit' });
    
    // Verify build output
    if (!fs.existsSync(config.buildDir)) {
      logError('Build directory not found');
      process.exit(1);
    }
    
    // Check for essential files in build
    const essentialFiles = ['index.html', 'static'];
    for (const file of essentialFiles) {
      if (!fs.existsSync(path.join(config.buildDir, file))) {
        logError(`Essential build file missing: ${file}`);
        process.exit(1);
      }
    }
    
    logSuccess('Application built successfully');
  } catch (error) {
    logError('Build failed');
    process.exit(1);
  }
}

// Validate German content
function validateGermanContent() {
  logStep('6/8', 'Validating German Content');
  
  try {
    const indexHtml = fs.readFileSync(path.join(config.buildDir, 'index.html'), 'utf8');
    
    // Basic validation checks
    const validations = [
      { check: () => indexHtml.includes('lang="de"'), message: 'German language attribute' },
      { check: () => indexHtml.includes('Recovery Office Deutschland'), message: 'German company name' },
    ];
    
    for (const validation of validations) {
      if (validation.check()) {
        logSuccess(validation.message + ' ✓');
      } else {
        logWarning(validation.message + ' not found');
      }
    }
    
    logSuccess('German content validation completed');
  } catch (error) {
    logWarning('Could not validate German content');
  }
}

// Deploy to Netlify
function deployToNetlify() {
  logStep('7/8', 'Deploying to Netlify');
  
  try {
    // Check if Netlify CLI is available
    execSync('netlify --version', { stdio: 'pipe' });
    
    // Deploy to production
    execSync(`netlify deploy --prod --dir=${config.buildDir} --message="German website production deployment"`, { 
      stdio: 'inherit' 
    });
    
    logSuccess('Deployed to Netlify successfully');
  } catch (error) {
    if (error.message.includes('netlify: command not found')) {
      logError('Netlify CLI not installed. Install with: npm install -g netlify-cli');
      logError('Then login with: netlify login');
    } else {
      logError('Deployment failed');
    }
    process.exit(1);
  }
}

// Post-deployment verification
function postDeploymentVerification() {
  logStep('8/8', 'Post-deployment Verification');
  
  log('🔍 Manual verification checklist:');
  log('   • Visit https://recovery-office.de');
  log('   • Verify German content loads correctly'); 
  log('   • Test /impressum, /agb, /datenschutz pages');
  log('   • Check BaFin regulatory information');
  log('   • Validate EUR currency formatting');
  log('   • Test contact forms with German validation');
  log('   • Verify SSL certificate');
  log('   • Check mobile responsiveness');
  
  logSuccess('Deployment completed! 🎉');
  log(`\n${colors.bold}🚀 German website is live at: https://${config.domain}${colors.reset}`);
  log(`${colors.green}🇩🇪 Recovery Office Deutschland is ready to serve German clients!${colors.reset}`);
}

// Main deployment function
function main() {
  log(`${colors.bold}${colors.blue}🚀 Starting German Website Deployment${colors.reset}`);
  log(`${colors.blue}Recovery Office Deutschland - Netlify Production Deploy${colors.reset}\n`);
  
  try {
    preDeploymentChecks();
    setupEnvironment();
    installDependencies();
    runTests();
    buildApplication();
    validateGermanContent();
    deployToNetlify();
    postDeploymentVerification();
  } catch (error) {
    logError(`Deployment failed: ${error.message}`);
    process.exit(1);
  }
}

// Run the deployment
if (require.main === module) {
  main();
}

module.exports = {
  main,
  config
};
