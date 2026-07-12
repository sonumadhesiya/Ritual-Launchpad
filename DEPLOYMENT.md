# 🚀 DEPLOYMENT GUIDE

Complete guide for deploying Ritual Launchpad to production.

## 📋 Pre-Deployment Checklist

- [ ] All features working on localhost
- [ ] MetaMask connection tested
- [ ] Token deployment tested
- [ ] Send/receive transactions tested
- [ ] Responsive design verified
- [ ] No console errors
- [ ] Performance optimized
- [ ] Security review done

## 🔨 Build Process

### Create Production Build

```bash
npm run build
```

This generates optimized files in `build/` folder:

- Minified JavaScript
- Optimized CSS
- Compressed assets
- Source maps (optional)

### Build Size

- Main JS: 50-100KB (gzipped)
- CSS: 20-30KB (gzipped)
- Assets: 10-20KB
- **Total**: ~100-150KB

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Easiest deployment option with automatic HTTPS, CDN, and zero config.

#### Steps:

1. **Install Vercel CLI**

   ```bash
   npm i -g vercel
   ```

2. **Deploy**

   ```bash
   vercel
   ```

3. **Follow prompts**
   - Accept default settings
   - Confirm deployment
   - Copy live URL

#### Features:

- ✅ Free HTTPS
- ✅ Global CDN
- ✅ Auto deployments from Git
- ✅ Environment variables
- ✅ Analytics included

### Option 2: Netlify

Another excellent option with similar features.

#### Steps:

1. **Install Netlify CLI**

   ```bash
   npm i -g netlify-cli
   ```

2. **Build**

   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=build
   ```

#### Features:

- ✅ Free HTTPS
- ✅ Form handling
- ✅ Serverless functions
- ✅ Git integration

### Option 3: GitHub Pages

Free hosting directly from GitHub repository.

#### Steps:

1. **Add to package.json**

   ```json
   {
     "homepage": "https://yourusername.github.io/ritual-launchpad"
   }
   ```

2. **Install gh-pages**

   ```bash
   npm install --save-dev gh-pages
   ```

3. **Add deploy scripts to package.json**

   ```json
   {
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d build"
     }
   }
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

#### Features:

- ✅ Free
- ✅ Git integration
- ✅ GitHub Pages URL

### Option 4: AWS S3 + CloudFront

For enterprise deployment.

#### Steps:

1. **Build**

   ```bash
   npm run build
   ```

2. **Create S3 bucket**
   - Enable static website hosting
   - Allow public access

3. **Upload build folder**

   ```bash
   aws s3 sync build/ s3://your-bucket-name
   ```

4. **Setup CloudFront distribution**
   - Origin: S3 bucket
   - HTTPS enabled
   - Custom domain (optional)

#### Features:

- ✅ Scalable
- ✅ High performance
- ✅ Custom domain
- ✅ HTTPS included

### Option 5: Traditional Web Hosting

Any standard web host works (GoDaddy, Bluehost, etc).

#### Steps:

1. **Build**

   ```bash
   npm run build
   ```

2. **Upload build folder via FTP**
   - Connect to hosting FTP
   - Upload contents of `build/` folder
   - Configure domain in hosting panel

#### Note:

- May require manual HTTPS setup
- No automatic deployments
- Good for static hosting

## 🔐 Security Configuration

### CORS Headers

Add to production server:

```
Access-Control-Allow-Origin: *
```

(Already safe since no backend)

### CSP Headers

```
Content-Security-Policy: default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'
```

### Security Headers

```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Referrer-Policy: strict-origin-when-cross-origin
```

## 📊 Performance Optimization

### Already Optimized:

- ✅ React production build
- ✅ CSS minification
- ✅ Code splitting
- ✅ Lazy loading
- ✅ Image optimization

### Verify with:

1. **Lighthouse**

   ```
   Chrome DevTools → Lighthouse
   ```

2. **WebPageTest**

   ```
   https://www.webpagetest.org/
   ```

3. **GTmetrix**
   ```
   https://gtmetrix.com/
   ```

## 🌍 Environment Variables

Create `.env` file (not needed for this project):

```
REACT_APP_NETWORK=11155111
REACT_APP_CHAIN_NAME=Ethereum Sepolia
```

Access in code:

```javascript
const network = process.env.REACT_APP_NETWORK;
```

## 🔄 CI/CD Setup

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: "14"
      - run: npm install
      - run: npm run build
      - name: Deploy to Vercel
        run: |
          npm i -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
```

## 📱 Progressive Web App (PWA)

Make it installable:

1. **Update manifest.json**
2. **Add service worker** (optional)
3. **HTTPS required** (automatically done on Vercel/Netlify)

Users can then:

- Install as app
- Use offline (with service worker)
- Add to home screen

## 🧪 Testing Before Deployment

### Checklist:

1. **Test on production build locally**

   ```bash
   npm run build
   npx serve -s build
   ```

2. **Test on multiple browsers**
   - Chrome
   - Firefox
   - Safari
   - Edge

3. **Test on multiple devices**
   - Desktop
   - Tablet
   - Mobile

4. **MetaMask connection**
   - Wallet connect
   - Sign transactions
   - Send tokens

5. **Performance**
   - Page load time
   - Animation smoothness
   - No console errors

## 📈 Monitoring

### Setup Monitoring:

1. **Vercel Analytics** (built-in)
2. **Google Analytics**
3. **Sentry** for error tracking
4. **UptimeRobot** for uptime monitoring

## 🔄 Continuous Deployment

### Auto-deploy on Git Push:

#### Vercel:

- Automatic on push to main
- Preview deployments on PRs
- Rollback option available

#### Netlify:

- Automatic on push to main
- Deploy previews
- Custom domain

#### GitHub Pages:

- Automatic on push to main
- GitHub Pages URL

## 🗺️ Domain Setup

### For Custom Domain:

1. **Purchase domain** (Namecheap, GoDaddy, etc)
2. **Update DNS**
   - Point to hosting provider
   - Add CNAME/A records

3. **Setup HTTPS**
   - Usually automatic
   - LetsEncrypt free cert

4. **Update baseURL** (if needed in code)

## 📦 Docker Deployment (Optional)

Create `Dockerfile`:

```dockerfile
FROM node:14-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
FROM nginx:alpine
COPY --from=0 /app/build /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
docker build -t ritual-launchpad .
docker run -p 80:80 ritual-launchpad
```

## 🚀 Post-Deployment

### After Going Live:

1. **Test live site thoroughly**
2. **Submit to search engines**
3. **Monitor analytics**
4. **Monitor error logs**
5. **Backup regularly**
6. **Keep dependencies updated**

### Search Engine Optimization (SEO):

1. **Add meta tags** in `public/index.html`

   ```html
   <meta name="description" content="Deploy ERC20 tokens easily" />
   <meta name="keywords" content="Web3, Ethereum, ERC20" />
   <meta name="viewport" content="width=device-width" />
   ```

2. **Submit to Google Search Console**
3. **Generate sitemap.xml**
4. **Add robots.txt**

## 📞 Support

### Troubleshooting:

**Issue**: CORS errors on production

- **Solution**: Check server CORS headers
- **Cause**: Browser security restrictions

**Issue**: MetaMask not connecting on production

- **Solution**: Ensure HTTPS used
- **Cause**: MetaMask requires HTTPS

**Issue**: Slow loading

- **Solution**: Enable CDN caching
- **Cause**: Large bundle size

## 🎯 Recommended Setup

1. **Use Vercel** for easiest deployment
2. **Connect GitHub** for auto-deploys
3. **Custom domain** for professional look
4. **Enable Vercel Analytics** for monitoring
5. **Add error tracking** with Sentry

## ✅ Deployment Checklist

- [ ] Build passes locally
- [ ] No console errors
- [ ] MetaMask tested
- [ ] Responsive design verified
- [ ] Performance optimized
- [ ] Chosen deployment platform
- [ ] Domain configured (if custom)
- [ ] HTTPS enabled
- [ ] Analytics setup
- [ ] Monitoring configured
- [ ] SEO meta tags added
- [ ] First backup created
- [ ] Go live!

## 📚 Resources

- [Vercel Docs](https://vercel.com/docs)
- [Netlify Docs](https://docs.netlify.com/)
- [GitHub Pages](https://pages.github.com/)
- [AWS S3 Hosting](https://docs.aws.amazon.com/s3/)
- [Web Performance](https://web.dev/)

---

**You're ready to deploy!** 🚀

Choose your platform and follow the steps above.

Questions? Check the documentation or open an issue.

Happy deploying! ✨
