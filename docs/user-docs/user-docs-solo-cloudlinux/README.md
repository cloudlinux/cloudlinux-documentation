# Cloudlinux Solo for end-users

## Introduction

CloudLinux OS Solo is designed for installation on VPS or dedicated servers with a single hosting account for any number
of websites.

We provide the CloudLinux OS Solo with pre-installed features, but for graphical interface, please install a control
panel on your server.

:::warning WARNING!
Currently supported OS version is CloudLinux OS Solo 8+ only. Therefore, for now, there is no possibility to use
CloudLinux OS Solo on servers with OS version 6 and 7. Please refer to the [currently supported OS versions](/introduction/solo/#cloudlinux-os-solo-lifecycle).
:::

## AccelerateWP

### Overview

AccelerateWP is a complex solution to help customers increase their WordPress site performance. 
With AccelerateWP you can manage optimization features, like object caching, CSS and JavaScript 
preprocessing and website preloading.


In order to start using AccelerateWP, go to the cPanel interface and find the `AccelerateWP` 
application in the `Software` section.


![cPanel Software section icon grid including AccelerateWP, Select PHP Version, and app installer tools](/images/user-docs/user-docs-solo-cloudlinux/AWPApp.webp)

If you use Plesk control panel, (1) trigger the side panel and (2) choose the AccelerateWP widget.

![Plesk Websites & Domains view with numbered callouts on sidebar control and AccelerateWP in the right menu](/images/user-docs/user-docs-solo-cloudlinux/AWPPlesk.webp)

If you use DirectAdmin control panel, hover over the main menu and choose the AccelerateWP in the Extra Features group.

![DirectAdmin sidebar with AccelerateWP highlighted under Extra Features beside dashboard activity cards](/images/user-docs/user-docs-solo-cloudlinux/AWPDirectAdmin.webp)

Click the application button and get into the AccelerateWP interface.

![AccelerateWP My WordPress Sites table listing domainuser.com with No advice in standard and Premium columns](/images/user-docs/user-docs-solo-cloudlinux/AWPUserUI.webp)

Each row in the table is the WordPress website that was found on server and each column is the 
optimization feature.

AccelerateWP is built as advice-driven plugin: the feature is suggested to be enabled once 
the Smart Advice is issued. Smart advice may be issued during profiling a website with X-Ray. 
X-Ray PHP profiler detects concrete bottlenecks in website performance and thus is able to select 
a best suited optimization feature to increase it significantly.

Use the `Advice available` link to check advice details and click the `Apply advice` 
button to activate the feature.

![Advice modal with Review badge for Turn on AccelerateWP listing a speed-up URL and Apply advice button](/images/user-docs/user-docs-solo-cloudlinux/AdviceReview.webp)

After a couple of minutes, the feature will be activated and advice becomes `Applied`.
Close the window and see `Active` link in the corresponding cell of the table.

![Advice modal with Applied badge for awpuser.com/awp, Rollback button, dimmed My WordPress Sites table behind](/images/user-docs/user-docs-solo-cloudlinux/AdviceApplied.webp)

If you still would like to try the feature on the website where advice was not issued,
click on the gear icon and enable the feature.

![Feature modal for domainuser.com with AccelerateWP toggle off and text explaining manual enable without SmartAdvice](/images/user-docs/user-docs-solo-cloudlinux/AWPEnableManually.webp)

### AccelerateWP feature: WordPress optimization plugin
AccelerateWP is a base feature that provides full page caching, GZIP compression and some other useful 
optimizations.

In order to start working with AccelerateWP feature, check if advice is available in the corresponding 
cell on the intersection of website and AccelerateWP column.

![AccelerateWP My WordPress Sites table listing domainuser.com with No advice in standard and Premium columns](/images/user-docs/user-docs-solo-cloudlinux/AWPUserUI.webp)

And click the "Apply advice" button to activate the AccelerateWP feature.

![Advice modal with Review badge for Turn on AccelerateWP listing a speed-up URL and Apply advice button](/images/user-docs/user-docs-solo-cloudlinux/AdviceReview.webp)

After a couple of minutes, the plugin will be installed.
Login into the WordPress Admin and find the AccelerateWP in the list of active plugins.

![WordPress Installed Plugins table with active AccelerateWP row showing Settings, Deactivate, and version line](/images/user-docs/user-docs-solo-cloudlinux/WPPlugins.webp)

Page caching will be enabled by default. Click the "Settings" link below the plugin name to configure additional options.

![AccelerateWP plugin Dashboard in WordPress with green activation banner and Clear cache quick actions](/images/user-docs/user-docs-solo-cloudlinux/AWPPlugin.webp)


#### Limitations
* the website must use PHP version 7.4 or higher.
* the WordPress version must be 5.8 and higher.
* the other WordPress Caching plugins must not be installed.
* the WordPress should not run in Multisite mode.


### AccelerateWP feature additional options
Find more additional options in WordPress admin page.

#### Mobile caching
Use it only if you website is adapted to use on smartphones and mobile phones.

Separate cache files for mobile devices. In this case the content for mobile devices will be cached 
into different cache file as for desktop\tablets.

This option is necessary if you have some functionality only for mobile devices, not for desktop\tablets.

The following diagram helps you understand if you need mobile caching.

![Flowchart with yes-no diamonds for mobile-optimized site and mobile-only content leading to caching recommendations](/images/user-docs/user-docs-solo-cloudlinux/MobileDiag.webp)

:::tip Note
If you use an additional layer of Cache (Varnish, NGINX , etc.) make sure it can distinguish between desktop and mobile visitors.
:::


#### User Cache
It is recommended to use such an option when your website has a unique content for each logged-in user. If the user is not logged-in, a common site cache will be used, otherwise each logged-in user’s content will be cached separately.


#### File Optimization
File Optimization consists of Minification and, for JavaScript, file Combining.

Minification is the process of minimizing code in your web pages and script files. Webmasters look at minification as a primary method of reducing website load times via the bandwidth they use.

Minification also reduces JS and CSS files. The goal is removing comments and extra spaces. It crunches variables that minimize code and ultimately reduces the file size.

After minification, the file still functions as it should. The difference is a reduction in bandwidth due to network requests.

Combining JavaScript files merges internal, external and inline scripts to reduce the number of HTTP requests.

#### CSS Files
**Minify CSS**

Minify CSS reduces file sizes by taking out white space and comments embedded in the code.

**Excluded CSS Files**

To single out those CSS files that should not be minimized, list the URLs of the CSS files that should be excluded from minification (one per line).

:::warning Caution!
For internal files, the domain part of the URL is stripped automatically.
:::

Use `(.*).css` wildcards to exclude all CSS files located at a specific path, for example `/wp-content/plugins/some-plugin/(.*).css`.

3rd Party: when excluding external CSS files, use the domain or the full URL path.

**Optimize CSS delivery (Critical Path CSS)**

Critical Path CSS eliminates render-blocking CSS on your website and improves browser page render performance. Your website will load much faster for your visitors.

:::tip Note
This feature can only be activated in the AccelerateWP hosting panel interface or in the SmartAdvice WordPress plugin. Once activated, you will be able to manage the options in the AccelerateWP WordPress plugin.
:::

![AccelerateWP File Optimization panel with Minify CSS and Optimize CSS delivery checked and excluded CSS field](/images/user-docs/user-docs-solo-cloudlinux/AWPCriticalCSSEnabled.webp)

The function starts automatically after switching on. It takes some time to generate the Critical CSS. You will see a notification with the generation status. If necessary, you can add additional styles to the Critical CSS in the fallback CSS field.

![AccelerateWP Dashboard blue notice Critical CSS generation progress plus Regenerate Critical CSS quick action](/images/user-docs/user-docs-solo-cloudlinux/AWPCriticalCSSStarted.webp)

Each time you change the site's theme, the Critical CSS will be regenerated. Also, if you have made any changes to the styles of your site, you need to manually regenerate the Critical CSS by clicking on the "Regenerate critical CSS" button.

**Aggressive mobile CSS optimization**

Reduces CSS exclusions on mobile, keeping only critical ones (`admin-bar`, `dashicons`, `wp-admin`). This option is a child of "Optimize CSS delivery" and requires "[Separate cache files for mobile devices](#mobile-caching)" to be enabled.

![File Optimization CSS options with Aggressive mobile CSS optimization checked; red arrow points to checkbox](/images/user-docs/user-docs-shared-pro-cloudlinux/AWPAgressiveMobileCssOptimizationOption.webp)

:::tip
Default: OFF. Aggressive CSS optimization may break styling on some sites. Each site needs individual testing after enabling.
:::

#### JavaScript Files
**Minify javascript files**

Minify JavaScript removes whitespace and comments to reduce the file size.

**Excluded JavaScript Files**

Specify URLs of JavaScript files to exclude from minification and combining (one per line). The domain part of internal URLs is stripped automatically. Use `(.*).js` wildcards to exclude all JS files located at a specific path. For external files, use the full URL or the domain name.

**Combine JavaScripts files**

This option will be active only if you choose Minify javascript files. It is not recommended for HTTP2.

**Excluded Inline JavaScript**

Specify patterns of inline JavaScript to exclude from combining (one per line).

**Load JavaScript deferred**

One major cause of slow web pages is a so-called blocking script: [https://www.dummies.com/web-design-development/javascript/deferred-loading-with-javascript/](https://www.dummies.com/web-design-development/javascript/deferred-loading-with-javascript/).

Loading JavaScript called a blocking script blocks the webpage from loading.

Using the `defer` attribute alerts the browser not to wait for the script. Things will continue as usual per the build HTML and DOM processes. Quietly, the script rests in the background, then runs once the DOM is built.

So, the `Load JavaScript deferred` option adds to each script tag the `defer` attribute.

**Excluded JavaScript Files** (defer)

Specify URLs or keywords of JavaScript files to exclude from defer (one per line).

**Delay JavaScript Execution**

This option helps to decrease the page load time by delaying loading of all JavaScripts on the page. This option can be applied only for already cached pages, it is incompatible with the Combine JavaScripts files option.

**Apply Delay JS only on mobile devices**

When enabled, Delay JS is applied only for mobile visitors while desktop visitors get standard JavaScript loading. This option is a child of "Delay JavaScript Execution" and requires "[Separate cache files for mobile devices](#mobile-caching)" to be enabled.

![Delay JavaScript execution panel with delay on and Apply Delay JS only on mobile devices checked; red arrow](/images/user-docs/user-docs-shared-pro-cloudlinux/AWPApplyDelayJsOnlyOnMobileOption.webp)

:::tip
Default: OFF. Aggressive optimization may affect JavaScript interactivity on some sites. Each site needs individual testing after enabling.
:::


#### Media
**LazyLoad**

LazyLoad affects the page in the next way - if the user opens the page for the first loading there will be only first displayed (visible to user) images, others will be loaded if the user scrolls down. Images added via a CSS file or the `<style>` tag are lazy-loaded only when **Enable for CSS background images** is on.

The following options allows working with LazyLoad
* Enable for images
* Enable for CSS background images
* Enable for iframes and videos
* Replace YouTube iframe with preview image (available when LazyLoad for iframes and videos is on; it can significantly improve loading time on pages with many YouTube videos)
* Excluded images or iframes


**Reduce font-related layout shifts**

Generates `@font-face` rules with CSS metric overrides (`size-adjust`, `ascent-override`, `descent-override`, `line-gap-override`) that adjust fallback fonts to match web font dimensions, reducing Cumulative Layout Shift (CLS).

Supported font sources:
* Google Fonts URLs (`fonts.googleapis.com`)
* `@font-face` rules in CSS
* `font-family` declarations

![AccelerateWP Media Fonts: Reduce font-related layout shifts checked; red arrow points to that checkbox](/images/user-docs/user-docs-shared-pro-cloudlinux/AWPReduceFontRelatedLayoutShiftsOption.webp)

:::tip Note
Default: ON.
:::

#### Image Dimensions
Add Missing Image Dimensions

Correct image dimensions help the browser to recognize page structure without delays, because the browser knows how much space is needed for the image.

Cases when image will not be affected by the *Add Missing Image Dimensions*:

* Images which have any attribute with name containing `*height*` or `*width*`
* Images which are part of the `<picture>` tag
* SVG images
* Image from external domains

#### Image Optimization
Optimize image delivery by minifying the existing images and serving next-gen image formats when possible.

:::tip Note
This feature can only be activated/deactivated in the AccelerateWP hosting panel interface or in the SmartAdvice WordPress plugin.
:::

![AccelerateWP WordPress Media settings: Enable image optimization checked but disabled; use AccelerateWP control panel note](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationSettings.webp)

After activating the function, it will start searching for files in the `WP_CONTENT_DIR/uploads` folder in supported formats - jpg, jpeg, gif and png.

Each found file (except those already optimized) will be queued for optimization using CloudLinux SaaS.

In the WordPress admin interface, the number of images to optimize will be displayed at the top of the AccelerateWP settings screen.

![AccelerateWP Media tab blue banner reporting thousands of images in minification queue above LazyLoad options](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationProgress.webp)

After the file is successfully optimized, a notification will be sent to the special API of the site that the file is ready.

The original file will be copied to the backup folder:  
`WP_CONTENT_DIR/accelerate-wp/images/backup/uploads/{relative_path_of_the_file}`  
Then it was replaced with an optimized one and added with an additional file in the webp format.

The image optimization function automatically activates the ability of the plugin to replace the original images with the WebP format if they are present in the file system.

When a new image is uploaded to your site using the WordPress functions/interface, it will be submitted for optimization with high priority.

After optimization of all images is completed, you will see the notification in the admin panel.

![Green admin notice Image minification successfully completed on AccelerateWP Media settings page](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationSuccess.webp)


**Restore images from backup folder**

`WP_CONTENT_DIR` - path to your site's wp-content folder

Test before run (dry run):  
```rsync -avnI WP_CONTENT_DIR/accelerate-wp/images/backup/uploads/ WP_CONTENT_DIR/uploads```

Restore and override files from backup folder:  
```rsync -avI WP_CONTENT_DIR/accelerate-wp/images/backup/uploads/ WP_CONTENT_DIR/uploads```

**Troubleshooting**

**Wrong file permissions** - Image optimization will not start and show an admin notice. You can try re-enabling the optimization feature again or create folders manually.

![Red-accent error notice listing accelerate-wp backup and temp folders missing write permissions for optimization](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationWrongFilePermissions.webp)

**Database table cannot be created** - Image optimization will not start and show an admin notice. You can try re-enabling the optimization feature or contact your system administrator.

![Red-accent error Could not create wp_wpr_image_optimization table with re-enable after fixing DB permissions note](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationDatabaseTableCannotBeCreated.webp)

**Monthly quota exceeded** - Your plan has reached the feature usage limit for current month. The plugin will show an admin notice and pause the image optimization until the start of the next month.

![Yellow left-bar notice image optimization paused after reaching the monthly usage limit](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationMonthlyQuotaExceeded.webp)

**Authentication failed** - The plugin will postpone the image optimization process and retry every 15 minutes. If the authentication is failing for more then 24 hours, the plugin will stop the process and show an admin notice. Contact your system administrator.

![Red-accent admin notice: optimization stopped after 24h failed auth to minification service; contact administrator](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationAuthenticationFailed.webp)

**SaaS service not available** - The plugin will show an admin notice, pause processing other jobs in the queue and retry every 5  minutes for the next hour and then every hour.

![Yellow-accent admin notice: optimization paused; image minification service temporarily unavailable](/images/user-docs/user-docs-solo-cloudlinux/AWPImageOptimizationSaaSServiceNotAvailable.webp)

**Some WebP images not loading on nginx**

1. Insert this block **before** the server directive, which creates the `$webp_suffix` if the browser supports WebP:
```
map $http_accept $webp_suffix {
    default "";
    "~*webp" ".webp";
}
```
2. Insert this block **inside** the server directive:
```
location ~* ^(/wp-content/.+)\.(png|jpe?g)$ {
    set $base $1;
    set $webp_uri $base$webp_suffix;
    set $webp_old_uri $base.$2$webp_suffix;
    set $root "<<FULL PATH OF WP-CONTENT PARENT>>";
    root $root;
    add_header Vary Accept;
    try_files $webp_uri $webp_old_uri $uri =404;
}
```
3. Make sure to replace `<<FULL PATH OF WP-CONTENT PARENT>>` with the actual **absolute path** to the wp-content folder, without the folder itself. Example: `/home/john/public_html/`.

#### Preload
**Preload Cache**

Usually, a page cache is created when this page is first visited. You can activate the preload page cache. It means that the cache for the page will be created when the page is created or updated.

If sitemap-based cache preloading is activated, a specified sitemap file will be used for preliminary cache generation.

**Preload Links**

Provides functionality to preload the HTML content of the hovered link for acceleration loading pages after click.

**Prefetch DNS Requests**

If your website uses external resources (e.g. Google fonts, YouTube video, etc.), AccelerateWP can preload these resources for accelerating loading pages. To activate preloading external URLs, provide a list of external URLs.

**Preload Fonts**

Accelerates the loading of fonts by the browser, informing the browser at the very beginning of the request about the full list of fonts to download


#### Advanced Rules
Advanced site caching settings. If you have specific pages that must be processed individually you can add a custom rule for them.

**Never Cache URL(s)**

Provide a list of URLs that cannot be cached.

**Never Cache Cookies**

Provide a list of full or partial cookie IDs (one per line). A page is not cached when one of these cookies is set in the visitor's browser.

**Never Cache User Agent(s)**

Provide a list of user agent strings that should never see cached pages (one per line).

**Always Purge URL(s)**

You can specify URLs that will be deleted from the cache when any post or page will be updated.

**Cache Query String(s)**

By default AccelerateWP does not cache URLs with query strings, but in this option, you can specify GET-parameters that must be cached.


#### Database
Database optimization provides clearing database from expired and unused data.

**Post Cleanup**

Provides clearing posts revisions, autosaved drafts, and deleted posts from the trash. Be careful, you will not be able to restore this data after clearing it.

**Comments Cleanup**

Provides clearing spam and deleted comments from the trash. Be careful, you will not be able to restore this data after clearing it.

**Transients Cleanup**

Provides clearing temporary options for existing plugins and older unused options that keep after deleting plugins.

**Database Cleanup**

Provides table optimizations in your database server.

**Automatic cleanup**

Allows you to schedule periodic database cleanups.


#### Heartbeat
WordPress Heartbeat is a function of server polling that provides delivery data from server to browser periodically.

**Reduce or disable Heartbeat activity**

To control server loads you can activate the *Control Heartbeat* function and reduce or disable Heartbeat activity. You can manage Heartbeat activity separately for backend, frontend, and post-editing parts. Be careful, disabling Heartbeat can break plugins that use this functionality.


#### One-click AccelerateWP Add-ons

##### MaxCache activation steps 

:::tip 
The **MAx Cache** feature requires AccelerateWP version **3.20.0.3-1.1-33** or higher. Please make sure you are using the latest version of the plugin. 
:::
:::tip
Only available on the servers where MAx Cache Apache module is installed. 
:::

To turn on MAx Cache: 
1. In the WordPress Admin Dashboard, navigate to **AccelerateWP** -> **Settings** -> **Add-Ons**. 
2. Click on the toggle next to the **MAx Cache** feature to activate it. 
3. Directives for the Apache module "maxcache_module" will be added to .htaccess, which will automatically enable cache serving using Apache.

![AccelerateWP Add-ons page MAx Cache card with add-on status toggle off and red arrow; User Cache card below](/images/user-docs/user-docs-solo-cloudlinux/awp-maxcache-addons.webp)


#### CDN


:::tip Note
When using AccelerateWP CDN, then the enabling/disabling can only be done in the hosting panel in the AccelerateWP interface.
:::

Enabling AccelerateWP Content Delivery Network using Advice will automatically set up your AccelerateWP WordPress plugin.

![AccelerateWP CDN settings in WordPress with Enable Content Delivery Network checked and purge CDN cache button](/images/user-docs/user-docs-solo-cloudlinux/AWPCDNEnabled.webp)

CDN stands for Content Delivery Network, the feature that simplifies and speeds up resources loading for your customers.

In order to start using 3rd party CDN, you need:
1. Public website on the Internet with a valid domain name
2. PullZone of CDN

To set up a CDN in the AccelerateWP you must register CDN zone and get pull zone configuration.

Go to the WP Admin of your WordPress site, open the settings of the AccelerateWP (Step 1) and select the Content Delivery section (Step 2). Select the option: Enable Content Delivery Network (Step 3) and fill in the "CDN CNAME(s)" field with CDN pull zone address (Step 4).

![AccelerateWP CDN screen with red numbered steps from Settings menu through enable CDN CNAME fields to Save changes](/images/user-docs/user-docs-solo-cloudlinux/CDNFlow.webp)

Click the "Save changes" button (Step 5).

In order to check CDN is working, open website in incognito mode with Developer Tools open in your browser. Go to the "Network" tab, find the "Domain" column, you should see the specified address in the CDN settings of the AccelerateWP plugin for your js/css/image files.


#### Tools
For backing up the settings, there is a function for exporting settings. To use it, click the *Download settings* button. When you need to restore settings, choose your saved settings file and click the *Upload file and import settings* button.


### AccelerateWP Premium: Object caching feature

:::tip Note
Object caching is a feature of AccelerateWP Premium.
:::

Unlike full page caching, this mechanism is not saving the whole page in cache, but stores database 
query results in additional storage for quick access. This mechanism is really helpful in case your 
site needs to process multiple pages per second as requests come in and may be helpful in case when 
full page caching cannot be used, e.g. on personalized pages.

The Object caching feature is recommended to use in the following:

* Websites used for extremely active exchange of information (forums, blogs, etc..)
* Websites with too many requests running at the same time
* Websites having important pages that cannot be cached entirely and exclude from the "whole page caching" due to any reason

In order to start working with Object caching feature, check if advice is available in the corresponding
cell on the intersection of website and AccelerateWP Premium column.

![AccelerateWP sites table Premium column showing No advice and blue Incompatible link for domainuser.com](/images/user-docs/user-docs-solo-cloudlinux/AWPPremiumUI.webp)

And click the "Apply advice" button to activate the Object caching feature.

![Advice modal with Review and Premium badges for Turn on Object Caching, Apply advice, dimmed My WordPress Sites](/images/user-docs/user-docs-solo-cloudlinux/AWPPremiumReview.webp)

If you still would like to try the feature on the website where advice was not issued,
click on the gear icon and enable the feature.

![Feature modal for domainuser.com with AccelerateWP toggle off and text explaining manual enable without SmartAdvice](/images/user-docs/user-docs-solo-cloudlinux/AWPEnableManually.webp)

In case if you still don't have active Premium subscription, you will see the following
window with link to the page where you can upgrade subscription.

![Upgrade your subscription modal for Object cache with blue Upgrade subscription and Close over My WordPress Sites](/images/user-docs/user-docs-solo-cloudlinux/AWPUpgradeLink.webp)

When upgrade link is clicked, you will see the billing interface opened in new browser window.
Successful upgrade of your subscription will automatically close the billing window and start
background upgrade process. Once your payment is processed, feature will be automatically installed
on the website.

![Modules billing dialog showing payment received and Object cache line with blue enabled toggle for domain.com](/images/user-docs/user-docs-solo-cloudlinux/AWPUpgradeModuleWait.webp)

If you don't see any links, contact your hoster to upgrade your subscription manually.

![Upgrade subscription modal: contact administrator text, Object cache description, Close over dimmed My WordPress Sites](/images/user-docs/user-docs-solo-cloudlinux/AWPUpgradeNoLink.webp)

If subscription is active, you will bypass the subscription window and proceed
directly to the plugin installation.

After a couple of minutes, the object cache instance will be configured, plugin will be installed and activated.

![Advice modal Applied and Premium badges for Turn on Object Caching with Rollback over My WordPress Sites table](/images/user-docs/user-docs-solo-cloudlinux/AWPPremiumApplied.webp)

Close the window and see "Active" link in the corresponding cell of the table.

Object caching does not require any additional configuration.

#### Limitations
There are the following requirements to activate Object Caching:
* the website must use PHP version 7.2 or higher.
* the website must use the php-fpm or lsapi PHP handler.
* the Redis PHP extension must be installed and loaded for the PHP version of the website.
* the WordPress version must be 3.7 and higher.
* the other WordPress Caching plugins must not be installed.
* the [Snuffleupagus](https://snuffleupagus.readthedocs.io/) must be turned off.
* the WordPress should not run in Multisite mode.


### FAQ

#### What does "AccelerateWP is advice-driven" mean?
CloudLinux automatically tracks slow requests for the websites for the appropriate period of
time and sometimes creates an advice to activate the specific feature for your website. 
When you see the `Advice available` link in the corresponding feature cell, it means that 
AccelerateWP decided that this feature will significantly improve the performance of your website. 
Otherwise you see the `No advice` note.

![cPanel AccelerateWP My WordPress Sites table with Advice available in Premium column and No advice in standard](/images/user-docs/user-docs-solo-cloudlinux/FAQAdviceTable.webp)

Click the `Advice available` link and push `Apply advice` button to automatically enable the feature.

![Advice modal Review badge Turn on AccelerateWP for awpuser.com with speed-up URL and Apply advice buttons](/images/user-docs/user-docs-solo-cloudlinux/FAQAdviceReview.webp)

#### What should I do if I see both the "No advice" note and the "Incompatible" link?
Causes of the `Incompatible` note are always Limitations: [AccelerateWP](/user-docs/user-docs-solo-cloudlinux/#limitations) or
[AccelerateWP Premium](/user-docs/user-docs-solo-cloudlinux/#limitations-1) related ones.

Each message has a small "how to", so you can try to fix them by yourself via control panel or WordPress Admin interface.

![AccelerateWP sites table with Incompatible link and dark tooltip The website is incompatible with this module](/images/user-docs/user-docs-solo-cloudlinux/FAQIncompatible.webp)

![Incompatibility dialog Unsupported PHP handler listing php-fpm and lsapi with How to fix guidance and Close](/images/user-docs/user-docs-solo-cloudlinux/FAQIncMessage.webp)

#### What should I do if I see the "Misconfiguration"?
The misconfiguration message can appear in the cases when optimization feature was activated, but AccelerateWP detects it as not working anymore.

The most frequent cases are:
* The object cache process cannot be started for some period of time.
  * **Resolution:** [contact our support team](https://cloudlinux.zendesk.com/hc/en-us/requests/new) for further investigation.
* WordPress Redis Object Cache plugin is disabled via WordPress Admin Gui/Plugins.
  * **Resolution:** You can resolve it by yourself via the WordPress Admin Gui.
* Version of PHP was changed for website and it is no longer compatible with feature.
  * **Resolution:** change website php version to the one which is compatible with optimization feature.
  
In all cases, please refer to the misconfiguration text, which has a small "how to", so you can try to fix them by yourself via control panel or WordPress Admin interface.

#### Feature activation starts, but fails with "post check issue"
Post check is a sanity check of your website to make sure that it is working properly after feature activation.

AccelerateWP expects website to:
* return http code 200 when downloading home page
* do not write any errors in logs

If you have some Post check issue after turning on the feature, you can leave them as disabled (in that case the engine reverts all changes). Or you can ignore the issue and continue working with the enabled Object Caching in order to manually check the source of the issue.

#### How to measure the speed of the website?
You can measure the speed of your website before turning On the Object Caching and after.

The popular tools:
* [PageSpeed Insights](https://developers.google.com/speed/pagespeed/insights/)
* [Pingdom Website Speed Test](https://tools.pingdom.com/)

#### Where the AccelerateWP tool log files are located?
Login via SSH, find in your home directory `~/.clwpos/main.log`. Or you can open it using the control panel file manager.

#### I already use the WordPress Redis object cache plugin. Will the AccelerateWP be useful for me?
No, in the current version we suggest the same optimization as you already have. But we include other useful features in the next versions, so let’s stay in touch.

#### I already use the WordPress Redis object cache PRO plugin. Will the AccelerateWP be useful for me?
No, in the current version we suggest the same optimization as you already have. But we include other useful features in the next versions, so let’s stay in touch.

#### Why did my site's PageSpeed score decrease after enabling AccelerateWP?
AccelerateWP & mod_pagespeed:
1. Enabling AccelerateWP activates the force gzip cache function when the cache is archived by the plugin, and Apache simply gives it as is to the user browser. In this case, the mod_pagespeed module cannot apply its optimizations, since it does not work with archives, but only with pure HTML.
2. AccelerateWP does not activate all possible resource optimizations by default.

Because of this, the total score of the site by PageSpeed may be reduced. **To improve the PageSpeed score, it is necessary to enable additional optimizations of AccelerateWP.**

AccelerateWP with maximum settings for fast sites gives a similar PageSpeed score for mobile and an improved result for desktop.
AccelerateWP with maximum settings for sites loading longer than 1 second always gives a better score than mod_pagespeed.

#### My subscription was upgraded, but feature was not installed automatically
This can be caused by several reasons. Either your website was detected to have malfunctions
or there was an issue with environment when feature was installed (e.g. bad internet connectivity with WordPress market).

First, try to enable feature manually using AccelerateWP interface. 
Most likely you will find human-readable error message there.

If the issue persists, or you cannot resolve it yourself, 
contact your hoster and attach `~/.clwpos/main.log` for further investigation. 


## End-user X-Ray plugin

The end-user X-Ray plugin can be installed and enabled by the server administrator via CloudLinux Manager.

![cPanel SOFTWARE section icons with red arrow pointing to X-Ray App link among PHP and site software tools](/images/user-docs/user-docs-solo-cloudlinux/solo_XRayEndUserPluginUIIcon.webp)

### How to manage the end-user X-Ray plugin

The web interface of the end-user X-Ray plugin is almost the same as the X-Ray administrator interface.

![PHP X-Ray dashboard Tracing tasks table one Running task for user1.com/wordpress and green Start tracing button](/images/user-docs/user-docs-solo-cloudlinux/XRayEndUserUI.webp)

But there are some differences and they are described further.

* End-users can create tasks only for their domains from the drop-down list:
  ![Start tracing dialog open Choose domain dropdown listing user1.com and sub.user1.com with Please specify mask error](/images/user-docs/user-docs-solo-cloudlinux/XRayEndUserUIStart.webp)
* To specify URL or wildcard, end-users should use the input field next to the domain:
  ![Start tracing dialog domain user1.com with Specify mask field wordpress/* outlined and Run button visible](/images/user-docs/user-docs-solo-cloudlinux/XRayEndUserUiSpecifyURL.webp)

:::warning Note
Tracing tasks created by an end-user will also be displayed in the administrator interface and administrators can manage
the end-user's tasks the same way as they manage their own. At the same time, tasks created by the administrator or
other end-users will not be displayed in the UI of the current user.
:::

### End-user X-Ray plugin limitations

* The end-user X-Ray plugin does not support creating continuous tasks.
* The administrator and the end-user can’t run the tracing task for the same Domain/URL at the same time. Once the
  administrator started a specific tracing task, the end-user will not be able to duplicate it. And the same is true for
  the administrators – they will just see the running task for the specific domain and see the notification that they're
  trying to create a tracing task with a duplicated URL.
* If continuous tracing is enabled for the domain, the end-user will not be able to create a new task for this domain
  because the same rule works - it will be a duplicate of the existing tracing tasks. The next warning will appear:

  ![Orange Warning banner Task is duplicated by URL with guidance to contact administrator and dismiss control](/images/user-docs/user-docs-solo-cloudlinux/XRayEndUserUIWarning.webp)

  To solve this, the existing running tasks for the same Domain/URL should be stopped or completed. You can find more
  details about this in
  the [FAQ](/cloudlinuxos/shared-pro/#what-should-i-do-if-i-see-the-warning-task-is-duplicated-by-url).


## SmartAdvice Plugin

### Overview

SmartAdvice Plugin is a WordPress Must Use Plugin that displays the available advice for the site, which can be
activated/deactivated from the WordPress admin panel.
The plugin is installed and removed automatically, depending on the advice available for the site.

:::tip Note
Advice is not displayed while the site has a compatibility issue with the recommended feature. Advice that was not
applied and has not been updated for a year becomes outdated and is no longer displayed in the plugin.
:::

### Requirements

* PHP version 7.0 or higher
* WordPress version 5.0 or higher
* The PHP function `stream_socket_client` must be enabled. If it is disabled, the plugin shows the message
  `Advice management requires php function "stream_socket_client".` instead of the list of advice.

These are the minimum versions for the plugin itself. Advice for AccelerateWP or Object Caching appears only if the site
also meets the requirements of that feature. See the limitations for
[AccelerateWP](/user-docs/user-docs-solo-cloudlinux/#limitations) and
[Object Caching](/user-docs/user-docs-solo-cloudlinux/#limitations-1).

### Managing Advice via SmartAdvice Plugin

If there is available advice, a widget will be displayed in the Dashboard of the WordPress site.
The widget and the plugin page are available to WordPress users who can manage site options, such as Administrators.
You can also open the plugin page from _Settings → SmartAdvice_.
The table displays a list of advice, their status (1) and the ability to go to their settings (2).
Click _See advice_ (2) to go to the detailed information of the advice.

![WordPress Dashboard SmartAdvice widget table two advices with Review buttons and See advice links annotated](/images/user-docs/user-docs-solo-cloudlinux/SmartAdviceDashboard.webp)

On the plugin page, you can see detailed information on each Advice (2), get acquainted with their statuses (1) and
apply them to automatically improve the website (3).

![WordPress SmartAdvice settings table: Review, Details, Apply columns; tooltip on Turn on Object Caching row](/images/user-docs/user-docs-solo-cloudlinux/SmartAdviceDetails.webp)

Some advice needs one more step before it is applied:

* CDN advice may ask you to accept the terms and conditions. Click _I accept_ to continue.
* Advice for a paid feature that is not included in your subscription opens a dialog asking you to upgrade. Use the
  button in the dialog or, if there is no button, contact your administrator. After a successful payment, the feature
  is applied within several minutes. Refresh the page to check the status.

Advice in the "Applied"(1) status can be deactivated using the "Rollback"(3) button.
The button opens a dialog where you can give a reason for the rollback (optional; the reason is sent to CloudLinux).
Click _Confirm_ to start the rollback.
Advice that is in the process of applying or rolling back, displays the percentage of progress (4).

The Review status means the advice is available and has not been applied yet. After a successful rollback, the feature
is turned off on the site and the advice returns to the Review status, so you can apply it again.

:::tip Note
Advice activation may take some time.
:::

![SmartAdvice table Applied badge and Rollback on AccelerateWP plus 70% spinner on Object Caching row](/images/user-docs/user-docs-solo-cloudlinux/SmartAdviceApply.webp)

If applying advice fails, you are notified at the top of the page. When the feature fails to activate or the site check
after activation fails, the changes are reverted and the feature stays turned off. The advice stays in the Review
status, so you can apply it again after fixing the reported issue.

![SmartAdvice settings red error banner plugin activation failed reverted caching plus advice Apply links](/images/user-docs/user-docs-solo-cloudlinux/SmartAdviceError.webp)

Please contact our [Support team](https://www.cloudlinux.com/support-portal/) if you are unable to resolve the issue
yourself.

### Email notifications

When new advice appears, the plugin sends an email to the WordPress administrators and to the email addresses of the
hosting account. If advice stays in the Review status, a reminder about that advice is sent no more often than once
every 30 days.

To stop emails about a type of advice, click _Don't show me this advice again._ in the email. This stops the emails for
your email address only and does not hide the advice in the plugin. The server administrator can turn off notifications
and [reminders](/cloudlinuxos/shared-pro/#smartadvice-email-reminders) for the whole server.


## PHP Selector

### Overview

To manager PHP versions and modules for user domains find “ Select PHP selector “

![cPanel Software section grid icons Select PHP Version MultiPHP editors AccelerateWP and related tools](/images/user-docs/user-docs-solo-cloudlinux/userdoc_php_selector_1.webp)

There are several tabs in PHP selector plugin:

**My domains** tab gives the ability to set default PHP version and monitor which settings need to be done to manage
domain php version by CloudLinux PHP selector.
Selected version will be applied for all user domains.

![PHP Selector My domains tab current PHP 8.1 summary and table row zoya.com ea-php80 handled by CloudLinux](/images/user-docs/user-docs-solo-cloudlinux/userdoc_php_selector_2.webp)

**Extensions** tab gives the ability to manage extensions for selected PHP version.

![PHP Selector Extensions tab PHP 8.1 alphabet-grouped grid of extension checkboxes enabled or disabled](/images/user-docs/user-docs-solo-cloudlinux/userdoc_php_selector_3.webp)

**Options** tab gives the ability to manage extensions for selected PHP version.

![PHP Selector Options tab PHP 8.1 list allow_url_fopen display_errors error_reporting dropdown and path fields](/images/user-docs/user-docs-solo-cloudlinux/userdoc_php_selector_4.webp)

## NodeJS/Python Selectors
Since CloudLinux Manager version 7.11.0-1 added support of NodeJS/Python selectors.
Detailed instructions of how yo use them can be found by the links below:
* [Node.js Selector client plugin](https://docs.cloudlinux.com/cloudlinuxos/lve_manager/#node-js-selector-client-plugin)
* [Python Selector client plugin](https://docs.cloudlinux.com/cloudlinuxos/lve_manager/#python-selector-client-plugin)

## Resource Usage client plugin
Since CloudLinux Manager version 7.11.0-1 added support of Resource Usage client plugin.

:::tip Note:
Because the CloudLinux OS Solo does not support LVE, customer can only see the Inodes usage.
Follow this documentation to [setup Inodes limits](https://docs.cloudlinux.com/cloudlinuxos/limits/#inodes)
On Plesk, CloudLinux OS Solo does not show the Resource Usage button. The plugin is available in cPanel and DirectAdmin.
:::

![Resource usage dashboard Current usage table one Inodes usage row with numeric usage and limit columns](/images/user-docs/user-docs-solo-cloudlinux/ResourceUsageWithoutLVE.webp)

See [Resource Usage client plugin](https://docs.cloudlinux.com/cloudlinuxos/lve_manager/#resource-usage-client-plugin)
