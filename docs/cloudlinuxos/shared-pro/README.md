---
sidebarDepth: 3
---
# CloudLinux OS Pro Components

## Introduction

CloudLinux OS Shared Hosting Pro was developed with shared hosting in mind. It’s a state-of-the-art operating system that gives shared hosting providers what they need: advanced automation, deep-look performance analytics, and centralized monitoring tools.

It includes additional tools to expand the functionality.

To activate CloudLinux OS Shared Pro, purchase a Shared Pro license or upgrade your existing one in [cln.cloudlinux.com](https://cln.cloudlinux.com). On a server that is not registered yet, follow [License Activation](/cloudlinuxos/cloudlinux_installation/#license-activation). On a server that is already registered, follow [Switching to a different license type](/cloudlinuxos/cloudlinux_installation/#switching-to-a-different-license-type). If you have an IP-based license, run `clnreg_ks --force` instead.

:::tip Info
Apart from the functionality described in this documentation section, the Shared Pro edition includes all the [CloudLinux Shared OS features](/cloudlinuxos/cloudlinux_os_components/#cloudlinux-os-components).
:::

## AccelerateWP

### Getting started

AccelerateWP carries a suite of optimization features that can be enabled and automatically configured for the end user's site.

There are AccelerateWP, AccelerateWP Premium and AccelerateWP CDN feature suites.

AccelerateWP suite is always enabled when AccelerateWP is turned on. Choose whether you want to offer AccelerateWP Premium 
offer AccelerateWP Premium or CDN (Content Delivery Network) for your users (by opting in) and click "Turn on" to start exploring AccelerateWP. 

:::tip Note
AccelerateWP Free suite is enabled by default on all new servers. Proceed to [suites configuration](/cloudlinuxos/shared-pro/accelerate-wp/#suites-usage-statistics) if your server has AccelerateWP already turned on.
:::

##### Activate AccelerateWP for a single server

![WHM CloudLinux Manager AccelerateWP tab: Premium Features checked, upgrade URL field, CDN section](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPAdminPaidPremium.webp)



:::tip Note
By default, AccelerateWP Premium suite includes Object Cache (which is not billable per user). If the option to allow billable optimization features is selected in CLN, the additional premium features will be included in the suite.
:::



![AccelerateWP settings: Premium Features with Object Caching, upgrade URL field, Turn on button](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPAdminNonPaidPremium.webp)


Enable AccelerateWP Free for all users on the server via [CLI](#enable-acceleratewp-free)

Enable AccelerateWP Premium for all users on the server via [CLI](#enable-acceleratewp-premium)

Once the AccelerateWP suite is enabled by an administrator,
end-users will see an AccelerateWP tab in their control panel interface and be able to activate the optimization feature.

When AccelerateWP CDN suite is enabled by the administrator, end-users will get 1 GB of CDN traffic and be able to activate
the feature to use until the limit is reached. Once the 1GB limit is reached - the end-user will be suggested to extend the CDN limit by
purchasing a CDN plan using [WHMCS or 3'd party billing](#whmcs-billing).

When the AccelerateWP Premium suite is enabled by the administrator, 
end-users will see the free Object Caching feature in their interface.
If current [CloudLinux license](/cln/dashboard/#acceleratewp-features-management-for-regular-customers) gives access to billable features - end-users will see Image Optimization and Critical CSS features as well.
but cannot activate the feature unless they purchase the feature using [WHMCS or 3'd party billing](#whmcs-billing).

##### Activate AccelerateWP Free on all servers via Centralized Monitoring

It is possible to activate AccelerateWP Free on all compatible servers via the [Centralized Monitoring UI](https://cm.cloudlinux.com) 
or via the [CLN UI](https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring). 
Once Activate button is clicked - AccelerateWP Free will be set up automatically on all compatible servers within couple of minutes.

![CLN C-Monitoring: Centralized Monitoring and AccelerateWP cards each with orange ACTIVATE](/images/cloudlinuxos/shared-pro/accelerate-wp/CMInstallationProd.webp)

##### Activate AccelerateWP Premium on all servers via Centralized Monitoring

Starting from ```lve-utils-6.5.11-1``` it is possible to activate AccelerateWP Premium via Centralized Monitoring as well.

![Select features modal: Premium Features checked, upgrade URL required, Cancel and ACTIVATE](/images/cloudlinuxos/shared-pro/accelerate-wp/CMInstallationPremium.webp)

AccelerateWP Premium will be activated on all compatible servers once activation button is clicked and upgrade url is provided.
Before using AccelerateWP Premium features - all end-users will be requested to upgrade to Premium plan using provided upgrade url.

:::tip Note
The list of AccelerateWP Premium features depends on current CloudLinux License, if it does not provide access to
billable features (Image Optimization, Critical CSS) - only Object Cache will be available
:::


##### AccelerateWP suite
This is a basic suite which includes [AccelerateWP base feature](/user-docs/user-docs-shared-pro-cloudlinux/#acceleratewp-feature-wordpress-optimization-plugin):
a WordPress optimization plugin that provides full page caching, GZIP compression and some other useful optimizations.

**AccelerateWP suite limitations**
* the website must be on an Apache or LiteSpeed web server;
* the website must be on a server with CloudLinuxOS Shared Pro, Solo, or Admin license
* the website must use PHP version 7.4 or higher.
* the WordPress version must be 5.8 and higher.
* no other WordPress Caching plugins must be installed.
* WordPress should not be running in Multisite mode.

##### AccelerateWP Premium suite

Starting from ```accelerate-wp-1.9-18``` - AccelerateWP Premium suite includes both free and billable optimization features. 
The available features depend on the CloudLinux license installed on the server.

For more information on how to set up a CloudLinux license with AccelerateWP Premium billable features, see
[Setup CloudLinux license with AccelerateWP Premium billable features](/cln/dashboard/#acceleratewp-features-management-for-regular-customers)

**Free features**
* Object Caching;

**Billable features**
* Image Optimization;
* Critical CSS;

Once a server is licensed with CloudLinux and has paid features enabled, 
both free and billable features become available. 
If the license does not include paid features, only free features will be accessible.

[Object Caching feature](/user-docs/user-docs-shared-pro-cloudlinux/#acceleratewp-premium-object-caching-feature).

The Object Caching mechanism stores database query results in additional storage for quick access. 
This mechanism is beneficial in cases if a website needs to process multiple pages per second as 
requests come in and may be helpful in cases when full-page caching cannot be used, e.g. on personalized pages.

:::tip Note
Starting from `accelerate-wp-1.11-1`, the Object Caching feature stores its data in [Valkey](https://valkey.io/),
an open source in-memory data store that is compatible with Redis. AccelerateWP installs it as a dependency
(the `alt-valkey` package) and runs a separate Valkey instance for each user who has Object Caching turned on.
Websites keep using the WordPress Redis Object Cache plugin and the PHP `redis` extension, so nothing has to be changed on the websites by hand.

After the update, AccelerateWP restarts the running Object Cache instances on Valkey in the background, a few users at a time.
A website's cache is empty right after the restart and fills up again as the website is visited.
The update does not change any website file: the `WP_REDIS_PATH` line in `wp-config.php` keeps naming `~/.clwpos/redis.sock`.
The update does not remove the `alt-redis` package.

What changes on the server:

| | Before `accelerate-wp-1.11-1` | Starting from `accelerate-wp-1.11-1` |
|-|-|-|
| Object Cache process | `/opt/alt/redis/bin/redis-server` | `/opt/alt/valkey/bin/valkey-server` |
| Per-user files in `~/.clwpos/` | `redis.conf`, `redis.log`, `redis.pid` | `valkey.conf`, `valkey.log`, `valkey.pid` |
| Socket | `~/.clwpos/redis.sock` | `~/.clwpos/valkey.sock`; `~/.clwpos/redis.sock` stays as a symbolic link to it |
| Diagnostic client | `/opt/alt/redis/bin/redis-cli` | `/opt/alt/valkey/bin/valkey-cli` |

If some users' Object Cache instances still run `redis-server` after the update, run `clwpos-daemon rolling-restart --replaced-binary-only` as root.
It resumes the move to Valkey in the background and leaves the instances already on Valkey alone.

On the CloudLinux subsystem on Ubuntu, the nightly cPanel update runs `apt-get upgrade`, which does not install new packages.
It keeps `accelerate-wp` at the previous version, and Object Caching keeps working on that version.
To update AccelerateWP and install `alt-valkey`, run once:
```
apt-get update && apt-get install accelerate-wp
```
:::

[Image Optimization feature](/user-docs/user-docs-shared-pro-cloudlinux/#image-optimization)

[Critical CSS feature](/user-docs/user-docs-shared-pro-cloudlinux/#css-files)

**Premium suite limitations**

* the website must be on an Apache or a LiteSpeed web server;
* the website must be on a server with CloudLinuxOS Shared Pro, Solo, or Admin license
* the website must use one of the following PHP handlers:
  * [php-fpm](https://blog.cpanel.com/how-to-use-php-fpm-with-cpanel/)
  * [lsapi](/cloudlinuxos/cloudlinux_os_components/#apache-mod-lsapi-pro)
* the website must use PHP version 7.2 or higher.
* the WordPress version must be 3.7 and higher.
* no other WordPress Caching plugins must be installed.
* the [Snuffleupagus](https://snuffleupagus.readthedocs.io/) must be turned off.
* WordPress should not be running in Multisite mode.

### Administrator interface

##### Overview

:::tip Note
Resellers' users are not allowed to use AccelerateWP features.
:::

In the _CloudLinux Manager → AccelerateWP_ tab an administrator has the opportunity to provide end-users with a suite of features, which on its turn could be activated by end-users.

![WHM CloudLinux Manager AccelerateWP tab: Premium Features checked, upgrade URL field, CDN section](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPAdminPaidPremium.webp)

Once the feature suite is enabled by the administrator, end-users will see an AccelerateWP tab in their control panel interface and be able to activate the optimization feature.

#### Suites usage statistics
When AccelerateWP is enabled, the AccelerateWP usage statistics are shown.

![AccelerateWP stats dashboard: Active Users and WordPress sites cards and per-user table](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPStats.webp)

It includes:
* `Active Users` block with the total number of users and number of users who have activated the optimization feature/total users
* `Wordpress sites on server` block with a total number of WordPress sites and WordPress sites optimized by the feature
* statistics table

Each row in the statistics table represents a particular user.

The first column `#of Wordpress sites` shows the total number of user's WordPress sites.

The second column `AccelerateWP` shows a number of user's WordPress sites, optimized by the feature.

To enable premium features, click on the "Activate premium features" link and select the options you want. To integrate functions with billing, you must specify the base URL for the purchase of the function by end users.

![WHM CloudLinux Manager AccelerateWP tab: Premium Features checked, upgrade URL field, CDN section](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPAdminPaidPremium.webp)

In case both AccelerateWP and AccelerateWP Premium feature suites are enabled, 
the statistics are extended with AccelerateWP Premium metrics.

![AccelerateWP Premium stats: summary cards and user table with Premium and CDN columns](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPStatsPremium.webp)

Please notice the `AccelerateWP Premium` rows in the `Active Users` and the `Wordpress sites on server` 
blocks, and also the `AccelerateWP Premium` column in the statistics table.

:::tip Note
Newly created users will be accounted for 10 min after adding. 
If you want to get updated statistics immediately, use the "Rescan users websites" button.
:::

#### Filters
You may use the following filters to browse AccelerateWP statistics slices.

![AccelerateWP Show only filter menu open listing WordPress, AccelerateWP, Premium, CDN options](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPFilters.webp)

* `Users with WordPress sites only` filter will show statistics for users who already have WordPress sites; users without WordPress installations will be hidden
* `Users with AccelerateWP only` filter will show statistics for users who utilize the AccelerateWP optimization feature; users who did not activate AccelerateWP feature will be hidden
* `Users with AccelerateWP Premium only` filter will show statistics for users who utilize the AccelerateWP Premium (Object Caching) feature; users who did not activate the AccelerateWP Premium feature will be hidden
* `Users with CDN Free only` filter will show statistics for users who utilize the AccelerateWP CDN feature
* `Users with CDN Pro only` filter will show statistics for users who utilize the AccelerateWP CDN Pro feature


### AccelerateWP CLI

CLI commands for managing AccelerateWP are provided by those utilities:

- `cloudlinux-awp-admin` - for administrator-side actions;
- `cloudlinux-awp-user` - for user-side actions;

[Smart Advice CLI for managing optimization advices](/cloudlinuxos/shared-pro/#smart-advice-cli-commands)

Starting from `accelerate-wp-1.6-6` AccelerateWP CLI utilities provide CLI versioning which is defined via `--api-version` option. 

:::tip Note
It is highly recommended to specify CLI version explicitly via --api-version, otherwise CLI will rely on default settings, 
which cannot guarantee backward compatability.
:::

<!----><a name="quick-start-guide-cli"></a>
#### Frequently used commands

##### Find all enabled premium users
*Note: this can also be viewed from the **AccelerateWP** tab in CloudLinux Manager*
```
cloudlinux-awp-admin get-stat
```

##### Enable AccelerateWP Free
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp --allowed-for-all
```

:::tip
Free CDN can only be installed based on SmartAdvice. The 1GB free CDN available only if Advice was given to the site. You can try to trace site via X-Ray, then the Advice might appear but it depends on the current rules for CDN Advice. Thus, the SmartAdvice can decide whenther CDN is not needed for some sites, therefore advice will not appear there. If there is no Advice, it means that that site does not need that type of optimization.

SmartAdvice may determine that certain websites don't require CDN resulting in the absence of Advice for you. If no Advice is provided, it indicates that the particular site doesn't necessitate that specific optimization.
:::

##### Enable AccelerateWP Premium
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --visible-for-all
```

##### Enable AccelerateWP Premium for free for all users:
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --allowed-for-all
```

##### Set Premium Upgrade URL
```
cloudlinux-awp-admin set-options --upgrade-url "https://plan.upgrade/splash" 
```

##### Enable AccelerateWP CDN free

**All users**
```
cloudlinux-awp-admin set-suite --suites accelerate_wp_cdn --allowed-for-all
```

**Single user or group of users**
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_cdn --allowed --users=<username1>,<username2>
```

##### Enable AccelerateWP CDN 50GB (example)
*Important note: each of these users will become billable to you as soon as you grant this entitlement*

**All users**
```
cloudlinux-awp-admin set-suite --suites accelerate_wp_cdn_pro --allowed-for-all
```

`--allowed-for-all` cannot be combined with `--attrs`. To set a custom limit, use `--allowed --users` with `--attrs`.

**Single user or group of users**
```
cloudlinux-awp-admin set-suite --suites accelerate_wp_cdn_pro --attrs='{"traffic_limit": "50 GB"}' --allowed --users <username>,<username2>
```

##### Revoke access to CDN

**All users**
```
cloudlinux-awp-admin set-suite --suites accelerate_wp_cdn_pro --disallowed-for-all
```

**Single user or group of users**
```
cloudlinux-awp-admin set-suite --suites accelerate_wp_cdn_pro --disallowed --users <username>,<username2>
```

##### Set Upgrade URL for CDN
```
cloudlinux-awp-admin set-options --suite accelerate_wp_cdn_pro --upgrade-url="https://plan.upgrade/cdn-boost"
```

##### Grant users access to ALL premium features
*Note - this is the most common and fundamentally the same as the users upgrading using the WHMCS plugin - you will only be billed for the users that activate at least one premium feature*

**All users**
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --allowed-for-all
```

**Single user or group of users**
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --allowed --users=<username1>,<username2>
```

##### Completely disallow access to premium features (including premium SmartAdvice)
**All users**
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --disallowed-for-all
```

**Single user or group of users**
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --disallowed --users=<username1>,<username2>
```

##### Enable all features
Use the cloudlinux-awp-admin enable-feature CLI command to ensure the best performance for every WordPress user. This CLI command scans the server for all WordPress sites, then activates the AccelerateWP feature suite. Activation is skipped for any sites with existing page caching or feature incompatibilities.
*Note: Please make sure your AccelerateWP version is >= 1.2-2 before proceeding.*
Scan the server in background mode and activate AccelerateWP on those WordPress sites where it is possible:
```
cloudlinux-awp-admin enable-feature --all
```

##### Check feature activation status
```
cloudlinux-awp-admin enable-feature --status
```


#### cloudlinux-awp-admin

```
cloudlinux-awp-admin --api-version <api_version> <command>
```

supported commands for `--api-version 1`:

- `set-suite` - manage optimization suites;
- `set-options` - manage server wide settings;
- `get-report` - get per user information about optimization suites statuses (allowed/disallowed) and usage of specific suites;
- `generate-report` - generate information, that is obtained via `get-report` command;
- `get-stat` - get total information about suites statuses (allowed/disallowed/visible) and usage of optimization features;
- `enable-feature` - activate free AccelerateWP feature to all users on the server;
- `object-cache-banner` - manage Redis Object Cache Pro banner visibility in WordPress (hide or show banner for specific WordPress site);

All CLI responses contain `result` field which says was call successful or not.
- `{"result": "success"}`  - in case of successful call
- `{"result": "ERROR_STRING"}` - in case of unsuccessful call, `result` contains string with error details. 
Response also could have `context` field to provide additional error info, e.g: username, optimization suite or feature, etc.
Example:
```
{
    "context": {
        "suite": "accelerate_wp_cdn"
    },
    "result": "Suite %(suite)s is not visible for users and so cannot be allowed in billing. Activate the suite on server first. Contact your hoster if you don`t have an access to the server.",
    "timestamp": 1691136964.3719108
}
```

##### Manage AccelerateWP optimization suites

`--api-version 1`

supported suites:
- `accelerate_wp` - AccelerateWP Free features;
- `accelerate_wp_premium` - AccelerateWP Premium features;
- `accelerate_wp_cdn` - AccelerateWP CDN 1 GB;
- `accelerate_wp_cdn_pro` - AccelerateWP CDN Pro (50GB by default);

supported actions for specific user(s):
- `--allowed` - make features of optimization suite ALLOWED to be activated by end-user;
- `--disallowed` - make features optimization suite DISALLOWED to be activated by end-user;

```
cloudlinux-awp-admin --api-version 1 set-suite --suites=<suites_comma_separated> --users=<usernames_comma_separated> (--allowed | --disallowed) [--attrs=<json_string>]
```

Examples of CLI commands to disable undesired optimization suite(s) for a single user.

To disable the AccelerateWP suite:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites=accelerate_wp --disallowed --users=<username>
```

To disable the AccelerateWP Premium suite:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites=accelerate_wp_premium --disallowed --users=<username>
```

To disable the AccelerateWP CDN suite:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites=accelerate_wp_cdn --disallowed --users=<username>
```

To disable the AccelerateWP CDN Pro suite:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites=accelerate_wp_cdn_pro --disallowed --users=<username>
```

To enable CDN Pro for a particular user:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites accelerate_wp_cdn_pro --allowed --users=<username>
```

To disable all suites:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites=accelerate_wp,accelerate_wp_premium,accelerate_wp_cdn,accelerate_wp_cdn_pro --disallowed --users=<username>
```

To define CDN traffic limit for AccelerateWP CDN Pro optimization suite (50GB limit is by default):
```
cloudlinux-awp-admin --api-version 1 set-suite --suites accelerate_wp_cdn_pro --allowed --users username1 --attrs='{"traffic_limit": "100 GB"}'
```

supported traffic limits:
- `50 GB` - default traffic limit, if no `--attrs` passed on `set-suite`;
- `100 GB`
- `250 GB`
- `500 GB`
- `1 TB`
- `2.5 TB`
- `5 TB`
- `10 TB`

For *_all_* users on the server:

Supported actions for all users:
- `--allowed-for-all` - make features of optimization suite ALLOWED to be activated for all end-users (and newly created);
- `--disallowed-for-all` - make features optimization suite DISALLOWED to be activated for all end-users (and newly created);
- `--visible-for-all` - make features of optimization suite VISIBLE for all end-users (and newly created);

```
cloudlinux-awp-admin --api-version 1 set-suite --suites=<suites_comma_separated> (--allowed-for-all | --disallowed-for-all | --visible-for-all)
```

Example of command to enable CDN Pro for all users:
```
cloudlinux-awp-admin --api-version 1 set-suite --suites accelerate_wp_cdn_pro --allowed-for-all
```

##### Manage AccelerateWP server wide settings

`cloudlinux-awp-admin --api-version <api_version> set-options`

`--api-version 1`

```
cloudlinux-awp-admin --api-version 1 set-options (--icon-visible=<on/off>) | (--object-cache-banner-visible=<on/off>) | (--suite="feature_suite" --upgrade-url="link_to_url") | (--features="optimization_features_comma_separated" --feature-visible=<on/off>)
```

To make AccelerateWP icon visible or invisible in end-user UI:

```
cloudlinux-awp-admin --api-version 1 set-options --icon-visible=on
```

```
cloudlinux-awp-admin --api-version 1 set-options --icon-visible=off
```

To change the default display of promotional materials (the banner of the WordPress Redis Object Cache plugin)
for all new activations of the Object Caching feature, you need to set the visibility setting

```
cloudlinux-awp-admin --api-version 1 set-options --object-cache-banner-visible=on
```

```
cloudlinux-awp-admin --api-version 1 set-options --object-cache-banner-visible=off
```

To make specific AccelerateWP feature visible or invisible to all users:

:::tip Note
Added in accelerate-wp >= 1.6-6
:::

supported features:
- `critical_css`
- `image_optimization`
- `object_cache`
- `cdn`

```
cloudlinux-awp-admin --api-version 1 set-options --feature-visible=on --features="<features_comma_separated>"
```

```
cloudlinux-awp-admin --api-version 1 set-options --feature-visible=off --features="<features_comma_separated>"
```


To set subscription upgrade url for specific AccelerateWP optimization suite:

for AccelerateWP Premium
```
cloudlinux-awp-admin --api-version 1 set-options --suite accelerate_wp_premium --upgrade-url="http://mybilling1.com"
```

for AccelerateWP CDN Pro
```
cloudlinux-awp-admin --api-version 1 set-options --suite accelerate_wp_cdn_pro --upgrade-url="http://mybilling2.com"
```

##### Generate AccelerateWP suites report for all users on server

`--api-version 1`

```
 cloudlinux-awp-admin --api-version <api_version> generate-report (--all | --status)
```

Start report generation:

```
 cloudlinux-awp-admin --api-version 1 generate-report --all
```

It starts data collection in background, so check status of generation by separate command:

```
 cloudlinux-awp-admin --api-version 1 generate-report --status
```

Rely on `scan_status` key to ensure scanning is over, for example if it is still in progress:
```
 {
    "last_scan_time": 1690198116,
    "result": "success",
    "scan_status": "in_progress",
    "timestamp": 1690199148.6370175,
    "total_users_scanned": 0,
    "total_users_to_scan": 1
}
```

##### AccelerateWP suites statistics

`--api-version 1`

```
cloudlinux-awp-admin --api-version <api_version> get-report (--all | --users=<usernames_comma_separated>)
```

Get suites statistics for all users:
```
cloudlinux-awp-admin --api-version 1 get-report --all
```

or for a particular user:
```
cloudlinux-awp-admin --api-version 1 get-report --users=<username>
```

This CLI command returns the following information:
* total number of users in the report -- `total_users_count`
* total number of websites in the report -- `total_wordpress_count`
* total number of users with particular suite enabled -- `total_users_count_active`
* total number of websites with particular suite enabled -- `total_sites_count_active`
* number of websites with a particular suite enabled per each user in the report -- `*_sites_count` in the `users` list
* suites visibility status per each user in the report -- `suites` in the `users` list
  * possible values for visibility status are: `visible`, `allowed`, `disabled`

The example output for a single user is given below:

```
{
    "last_scan_time": 1681198804,
    "result": "success",
    "timestamp": 1681203383.3503218,
    "total_sites_count_active": {
        "accelerate_wp": 1,
        "accelerate_wp_premium": 0
    },
    "total_users_count": 1,
    "total_users_count_active": {
        "accelerate_wp": 1,
        "accelerate_wp_premium": 0
    },
    "total_wordpress_count": 2,
    "users": [
        {
            "accelerate_wp_active_sites_count": 1,
            "accelerate_wp_premium_sites_count": 0,
            "suites": {
                "accelerate_wp": {
                    "source": "manual",
                    "status": "allowed"
                },
                "accelerate_wp_premium": {
                    "source": "default",
                    "status": "visible"
                }
            },
            "username": "user16",
            "wp_sites_count": 2
        }
    ]
}
```

##### AccelerateWP features statistics

Get overall AccelerateWP features usage statistics for a server with:

`--api-version 1`

```
cloudlinux-awp-admin --api-version 1 get-stat
```

This CLI command returns the following information:
* number of `allowed_users` in `total` and per feature
* number of `visible_users` in `total` and per feature
* number of `allowed_suites` per suite
* number of sites with enabled features in `total` and per feature -- `enabled_sites`
* number of users with visible features in `total` and per feature -- `visible_users`
* features which are currently allowed -- `features_allowed_by_default`
* features which are currently visible -- `features_visible_by_default`

The example output is given below:

```
{
    "accelerate_wp_suite_enabled_premium_suite_disallowed": 0,
    "accelerate_wp_suite_enabled_premium_suite_visible": 0,
    "allowed_suites": {
        "accelerate_wp": 1,
        "accelerate_wp_cdn_free": 1,
        "accelerate_wp_cdn_pro": 0,
        "accelerate_wp_premium": 1
    },
    "allowed_users": {
        "cdn_free": 1,
        "cdn_pro": 0,
        "critical_css": 1,
        "image_optimization": 1,
        "object_cache": 1,
        "site_optimization": 1,
        "total": 1
    },
    "enabled_sites": {
        "cdn_free": 0,
        "cdn_pro": 0,
        "critical_css": 1,
        "image_optimization": 0,
        "object_cache": 0,
        "site_optimization": 0,
        "total": 1
    },
    "enabled_suites": {
        "accelerate_wp": 0,
        "accelerate_wp_cdn_free": 0,
        "accelerate_wp_cdn_pro": 0,
        "accelerate_wp_premium": 1
    },
    "enabled_users": {
        "cdn_free": 0,
        "cdn_pro": 0,
        "critical_css": 1,
        "image_optimization": 0,
        "object_cache": 0,
        "site_optimization": 0
    },
    "features_allowed_by_default": [
        "cdn",
        "critical_css",
        "image_optimization",
        "object_cache",
        "site_optimization"
    ],
    "features_visible_by_default": [
        "cdn",
        "critical_css",
        "image_optimization",
        "object_cache",
        "site_optimization"
    ],
    "is_accelerate_wp_flag_enabled": false,
    "is_accelerate_wp_icon_enabled": true,
    "result": "success",
    "timestamp": 1690979440.5282295,
    "upgrade_urls": {
        "accelerate_wp_cdn_pro": null,
        "accelerate_wp_premium": null
    },
    "visible_users": {
        "cdn_free": 1,
        "cdn_pro": 0,
        "critical_css": 1,
        "image_optimization": 1,
        "object_cache": 1,
        "site_optimization": 1,
        "total": 1
    }
}

```

##### Activate free AccelerateWP for all WordPress sites on the server
`--api-version 1`:

```
cloudlinux-awp-admin --api-version 1 enable-feature (--all | --status)
```

Use this command to ensure the best performance for every end-user. CLI command
scans a server for all WordPress sites and activates the AccelerateWP
free feature suite. It can take up to 2 minutes for a single site. 
CLI command skips activation for WordPress sites with page caching or feature incompatibilities.

:::tip Note
Please make sure your AccelerateWP version is >= 1.2-2 before proceeding.
:::

Scan the server in background mode and activate free AccelerateWP plugin
on those WordPress sites where it is possible:
```
cloudlinux-awp-admin --api-version 1 enable-feature --all
```
The output will state the number of users for the scan and the
progress state of the process.

Check activation status:
```
cloudlinux-awp-admin --api-version 1 enable-feature --status
```
The output will be either:
* Activation is still in progress,
* Activation is done. The message will state how many users
were initially for the scan, a number of WordPress sites with
successfully activated suite and the total number of WordPress sites
scanned.

##### AccelerateWP disable Redis Object Cache Pro banner

`--api-version 1`

```
cloudlinux-awp-admin --api-version 1 object-cache-banner (--enable | --disable) (--all | --users=<usernames_comma_separated>)
```

Depending on the server settings, the `WP_REDIS_DISABLE_BANNERS` constant will be defined in the `wp-config.php` 
file when the module is activated, which affects the display of promotional materials.

To change the `WP_REDIS_DISABLE_BANNERS` constant for previously installed modules, you need to run a process to update the constant:

Hide on websites where the module is installed
- for all users:  
  ```cloudlinux-awp-admin --api-version 1 object-cache-banner --all --disable```
- for specific users (users separated by commas):  
  ```cloudlinux-awp-admin --api-version 1 object-cache-banner --users foo,bar --disable```
- for current user (run under the user):  
  ```cloudlinux-awp-user --api-version 1 object-cache-banner --all --disable```
- for a specific website (run under the user):  
  ```cloudlinux-awp-user --api-version 1 object-cache-banner --wp-path "" --domain "demo.com" --disable```

Display on websites where the module is installed
- for all users:  
  ```cloudlinux-awp-admin --api-version 1 object-cache-banner --all --enable```
- for specific users (users separated by commas):  
  ```cloudlinux-awp-admin --api-version 1 object-cache-banner --users foo,bar --enable```
- for current user (run under the user):  
  ```cloudlinux-awp-user --api-version 1 object-cache-banner --all --enable```
- for a specific website (run under the user):  
  ```cloudlinux-awp-user --api-version 1 object-cache-banner --wp-path "" --domain "demo.com" --enable```

If the banner was previously disabled/enabled for the user/website, 
then for its subsequent activation of the ObjectCache module, the general settings at the server level will be applied. 
This means that for each user/website we do not store an individual banner disable/enable setting.


##### SmartAdvice email reminders

This section outlines the process of managing email notifications from the SmartAdvice plugins. It applies to all users and it is a global (server-wide) setting.  

_Sending reminder notifications for not activated advices once a month:_  
```
cloudlinux-awp-admin --api-version 1 set-options --smart-advice-reminders=<on/off>
```
  

#### cloudlinux-awp-user

```
cloudlinux-awp-user --api-version=<api_version> <command>
```

supported commands:
- `enable` - activate specific optimization feature on WordPress site;
- `disable` - deactivate specific optimization feature on WordPress site;
- `get` - get information of optimization features on all user`s WordPress sites;

Use the following CLI command **_on behalf of a user_**

All CLI responses contain `result` field which says was call successful or not.
- `{"result": "success"}`  - in case of successful call
- `{"result": "ERROR_STRING"}` - in case of unsuccessful call, `result` contains string with error details

##### Enable optimization feature

`--api-version 1`

supported features:

- `accelerate_wp`
- `object_cache`
- `critical_css`
- `image_optimization`

```
cloudlinux-awp-user --api-version 1 enable --feature <feature> --wp-path <path_to_wordpress> --domain <user_domain> [--ignore-errors]
```

Use `--ignore-errors` to ignore WordPress site web-checks after enabling optimization features.

example of enabling Object Caching feature
```
cloudlinux-awp-user --api-version 1 enable --feature object_cache --wp-path "userwordpresssite" --domain username1.com
```

Please, make sure `--wp-path` is same as in `"path"` key of `cloudlinux-awp-user get` json output.

Successful response example of enabling feature:
rely on `feature.enabled` field to identify that feature was enabled
```
{
    "feature": {
        "enabled": true
    },
    "result": "success",
    "timestamp": 1690975273.8860605
}
```

##### Disable optimization feature

`--api-version 1`

supported features:

- `accelerate_wp`
- `object_cache`
- `critical_css`
- `image_optimization`

```
cloudlinux-awp-user --api-version 1 disable --feature <feature> --wp-path <path_to_wordpress> --domain <user_domain>
```

example of disabling Object Caching feature
```
cloudlinux-awp-user --api-version 1 disable --feature object_cache --wp-path "userwordpresssite" --domain username1.com
```

Please, make sure `--wp-path` is same as in `"path"` key of `cloudlinux-awp-user get` json output.


Successful response example of disabling feature:
rely on `feature.enabled` field to identify that feature was disabled
```
{
    "feature": {
        "enabled": false,
        "visible": true
    },
    "result": "success",
    "timestamp": 1690975273.8860605,
    "used_memory": null
}
```

##### AccelerateWP features detailed statistics

`--api-version 1`

```
cloudlinux-awp-user --api-version 1 get
```

The command reports:
* features allowed for a user -- `allowed_features`
* all user's websites `docroots` with features information per each `wps`, which includes:
  * status of each feature -- if the feature is `enabled`, if the feature is `visible`
  * issues detected (if any) for each feature
* subscription status (for premium features) -- `subscription`
* features visible for a user -- `visible_features`

The example output is given below:

```
{
    "allowed_features": {
        "accelerate_wp": [],
        "accelerate_wp_premium": []
    },
    "docroots": [
        {
            "domains": [
                "user0.com"
            ],
            "php_handler": "fastcgi",
            "php_version": "plesk-php73-fastcgi",
            "wps": [
                {
                    "features": {
                        "accelerate_wp": {
                            "enabled": false,
                            "issues": [
                                {
                                    "context": {
                                        "plugins": "WP Rocket"
                                    },
                                    "description": "Found conflicting plugins: %(plugins)s.",
                                    "fix_tip": "Deactivate and uninstall the conflicting plugin using the WordPress administration interface.",
                                    "header": "Conflicting plugins are enabled",
                                    "type": "incompatibility"
                                }
                            ],
                            "visible": true
                        },
                        "object_cache": {
                            "enabled": false,
                            "issues": [
                                {
                                    "context": {
                                        "blog_url": "https://blog.cloudlinux.com/",
                                        "supported_handlers": "php-fpm, lsapi"
                                    },
                                    "description": "Website uses unsupported PHP handler. Currently supported handler(s): %(supported_handlers)s.",
                                    "fix_tip": "Please, set or ask your system administrator to set one of the supported PHP handlers for the domain: %(supported_handlers)s. Or keep watching our blog: %(blog_url)s for supported handlers list updates.",
                                    "header": "Unsupported PHP handler",
                                    "type": "incompatibility"
                                }
                            ],
                            "visible": true
                        }
                    },
                    "path": "wordpress",
                    "version": "6.2"
                }
            ]
        },
        {
            "domains": [
                "sub.user0.com"
            ],
            "php_handler": "fastcgi",
            "php_version": "plesk-php73-fastcgi",
            "wps": []
        }
    ],
    "max_cache_memory": "64mb",
    "result": "success",
    "subscription": {
        "object_cache": "no"
    },
    "timestamp": 1681200081.765476,
    "upgrade_url": null,
    "used_memory": null,
    "visible_features": {
        "accelerate_wp": [
            "accelerate_wp"
        ],
        "accelerate_wp_premium": [
            "object_cache"
        ]
    }
}
```

### Configure redis extension for alt-php

Object cache optimization feature requires several php extensions to be enabled, so there is a script 
`/usr/share/cloudlinux/wpos/enable_redis_for_alt_php.py` which does configuration of
required modules: `redis`, `igbinary`, `json`.

By default, it modifies global php.ini and enables required extensions there.

Starting from `accelerate-wp >= 1.6-7` - to prevent this script of modifying 
global php.ini - create marker file: `/var/clwpos/admin/do_not_modify_global_php.flag`.
In that case, additional custom php ini with required php extension will be created and global php.ini remains unmodified.

### Billing Integration (upsell automation for premium features)
The premium features of AccelerateWP are intended to generate revenue for CloudLinux hosting customers by adding high-end performance value to WordPress that meets or exceeds the value of premium WordPress Hosting/Managed WordPress market leaders. AccelerateWP premium features are suggested to hosting end-users (and WordPress administrators) when substantial data supports a significant performance boost will be achived upon activation. 

#### Setting the upgrade URL
When a premium feature is suggested to the user/admin through our SmartAdvice utility, they will be prompted to upgrade. The upgrade URL is where the user will be sent when they click "upgrade" and this is customizable per server (or fleet). There are 2 common upgrade packaging models that will dictate how this URL is set and you will need to make this decision and configure the upgrade URL before offering AccelerateWP premium. The 2 packaging models are:
1. Include AccelerateWP Premium features in your highest tier hosting plans
2. Offer as an add-on subscription to existing hosting plans

Once you have made this decision, you will need to integrate your billing platform.

#### WHMCS billing

If you use WHMCS, AccelerateWP Premium billing integration is quite simple. CloudLinux developed its own WHMCS plugin which provides this out of the box. 
View our [documentation](/cln/whmcs_advantage/) to learn how to install and use the plugin.

#### Other billing integration

As AccelerateWP Premium is a feature that works on a subscription basis, we made it possible for hosters to integrate their existing billing systems with our plugin and sell the 
feature for their users.

When AccelerateWP Premium is enabled in the admin interface, users get a proposal to upgrade their subscription.

![Upgrade subscription dialog: contact admin for Object cache on cPanel AccelerateWP sites list](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPUpgradeNoLink.webp)

When a user upgrades the subscription to the plan with AccelerateWP support, billing must execute the following command on the server:
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --allowed --source=BILLING_OVERRIDE --users=<username>
```

This command makes two things:
- allow the user to install the plugin, bypassing the upgrade window;
- reports premium as being used to CLN, starting the billing cycle for the hoster.


When the user terminates or downgrades the plan, the following command must be executed by the billing system:
```
cloudlinux-awp-admin set-suite --suites=accelerate_wp_premium --default --source=BILLING_OVERRIDE --users=<username>
```

### Setup upgrade URL for AccelerateWP Premium

The upgrade window can be customized with a link to the plan upgrade page, which can be set using the CLI command:

```
cloudlinux-awp-admin set-options --upgrade-url https://plan.upgrade/splash
```

![Upgrade subscription modal for Object cache with Upgrade subscription and Close buttons](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPUpgradeLink.webp)

AccelerateWP automatically appends GET parameters when the link is displayed.

```
https://plan.upgrade/splash/?m=acceleratewp&action=provisioning&username=democom&domain=demo.com&server_ip=10.51.0.10
```

| Parameter | Value        | Description                                              |
|-----------|--------------|----------------------------------------------------------|
| m         | acceleratewp | Constant.                                                |
| action    | provisioning | Constant.                                                |
| username  | democom      | Customer's account name.                                 |
| domain    | demo.com     | Customer's account primary domain.                       |
| server_ip | 10.51.0.10   | Primary IP of the server where AccelerateWP is installed |

Parameters can be used to determine the billing account of the user in order to display the proper page. 
WHMCS plugin already has an automatic redirect to the upgrade page, there is only needed to set upgrade-url 
to the root of your WHMCS instance.

```
cloudlinux-awp-admin set-options --upgrade-url https://whmcs.mydomain.zone/
```

Upgrade URL is opened in a modal browser window and will be automatically closed
when AccelerateWP receives a callback about the successful upgrade.

The callback is already implemented in the WHMCS plugin, but if you are using some other billing,
you should add the following code on the page which appears when a user successfully upgrades the subscription.

    <script>
    if(window.opener && !window.opener.closed) {
        window.opener.postMessage('PAYMENT_SUCCESS', '*');
    }
    </script>


In order to remove the link, just set the upgrade URL to the empty one.

```
cloudlinux-awp-admin set-options --upgrade-url ''
```

### Disable AccelerateWP Premium

If you would like to stop using AccelerateWP Premium, 
click on the `manage` link and remove the `Premium Features` checkbox.
AccelerateWP will be still available for your users.

![Manage dialog: Premium Features checked, SmartAdvice needs X-Ray warning, Save and Cancel](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPDisablePremiumOnly.webp)

### Disable AccelerateWP

If you would like to stop using AccelerateWP completely, toggle the `AccelerateWP` back.
Both AccelerateWP and AccelerateWP Premium will be turned off.

![CloudLinux Manager AccelerateWP on with Premium manage, Rescan, stats cards, users table](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPDisable.webp)

This operation will:
* disable the AccelerateWP tab in the users' control panel interface
* disable all AccelerateWP optimization suites
* deactivate all optimization features for all users

This operation will NOT:
* cancel the subscription made by the user in WHMCS or other billing. The user's subscription stays 
  alive and the user will still be charged in the billing system unless the hoster manually makes a refund


### Logs
The main AccelerateWP log is located at
* `/var/log/clwpos/main.log`


In case AccelerateWP Premium is active, the auxiliary monitoring daemon `clwpos_monitoring` is also activated. Its log is located at
* `/var/log/clwpos/daemon.log`


### FAQ

#### With which panel can I use AccelerateWP?

AccelerateWP is compatible with cPanel, Plesk, and DirectAdmin, and it also [supports custom control panel integration](https://blog.cloudlinux.com/acceleratewp-is-now-supporting-custom-control-panel-integration).


#### Is it possible to use AccelerateWP on a non-control panel server?

Yes, if a custom integration mechanism is used: [custom control panel integration](https://blog.cloudlinux.com/acceleratewp-is-now-supporting-custom-control-panel-integration).

#### Do you plan to enable support of the Nginx server?

This is a part of our very long-term plans, thus not expected in the nearest future.

#### How will it help my customers?

AccelerateWP is a complex solution to help your customers increase their WordPress site performance. AccelerateWP brings number of optimization features, like object caching, css and js preprocessing and website preloading.

<!----><a name="how-could-i-monitor-redis-instances-while-using-the-acceleratewp-premium-suite"></a>
#### How could I monitor Object Cache instances while using the AccelerateWP Premium suite?

A dedicated Object Cache server process is started for a user after activating the AccelerateWP Premium Object Caching feature for at least one WordPress site.
It is killed after AccelerateWP Premium Object Caching has been deactivated for all user's websites.

Look through the processes list to check the Object Cache status for a particular user:
```
 ps aux | grep -E 'valkey-server|redis-server'

 awpuser  2662517  0.0  0.5 101096  8512 ?        Sl   15:33   0:00 /opt/alt/valkey/bin/valkey-server unixsocket:/home/awpuser/.clwpos/valkey.sock
 awpuser2 2662530  0.0  0.5 101096  8420 ?        Sl   15:33   0:00 /opt/alt/redis/bin/redis-server unixsocket:/home/awpuser2/.clwpos/redis.sock
```
Search for both process names. Before `accelerate-wp-1.11-1`, the Object Cache process is `/opt/alt/redis/bin/redis-server` and its socket is `~/.clwpos/redis.sock`.
After the update to `accelerate-wp-1.11-1`, each user's cache moves to Valkey at its own restart, so for a short time some users are still listed with `redis-server`, as `awpuser2` above.
If they stay on `redis-server`, run `clwpos-daemon rolling-restart --replaced-binary-only` as root to resume the move.

Starting from `accelerate-wp-1.11-1`, the instance's files in the user's `~/.clwpos/` directory are `valkey.conf`, `valkey.log`, `valkey.pid` and the socket `valkey.sock`
(before: `redis.conf`, `redis.log`, `redis.pid` and `redis.sock`). `redis.sock` stays there as a symbolic link to `valkey.sock`, because the websites connect through it.
When the home directory path is too long for `valkey.sock` (for example, a very long Plesk domain name), the instance keeps listening on `redis.sock` itself.

To check that the instance answers, use `valkey-cli` (before `accelerate-wp-1.11-1`: `/opt/alt/redis/bin/redis-cli`) with the socket the websites use:
```
 /opt/alt/valkey/bin/valkey-cli -s /home/awpuser/.clwpos/redis.sock ping

 PONG
```

In case if AccelerateWP Premium is active, the auxiliary monitoring daemon `clwpos_monitoring` is also activated. It checks the Object Cache instances each 5 minutes, starts new instances, restart failed ones and kills the “garbage” instances if needed.
Check daemon status using `service clwpos_monitoring status` and its main log: `/var/log/clwpos/daemon.log`.

#### My users are complaining that their features are not installed automatically after a subscription upgrade
This can be caused by several reasons. Either your customer's website was detected to be malfunctioning
or there was an issue with the environment when the feature was installed 
(e.g. bad internet connectivity with the WordPress market).

First, try to enable the feature manually using the AccelerateWP interface. 
Most likely you will find a human-readable error message there.

Next, you can try to dive into `/var/log/clwpos/daemon.log` and find the reason why the `enable` command failed.
Here is an example of a successful feature installation for reference:


    2023-02-14 11:01:14,696: (clwpos.daemon_base) [INFO] Running cloudlinux-awp-user enable --feature object_cache --domain wpujj.com --wp-path
    2023-02-14 11:01:15,081: (clwpos.daemon_base) [INFO] Command succeded with output:
    `CompletedProcess(args=['/bin/cagefs_enter.proxied', 'cloudlinux-awp-user', 'enable', '--feature', 'object_cache', '--domain', 'wpujj.com', '--wp-path', ''], returncode=0, 
    stdout='{\n "context": {\n "domain": "wpujj.com",\n "feature": "object_cache"\n  },\n  "result": "success",\n "timestamp": 1676372475.044419,\n \n}\n', stderr='')`
    2023-02-14 11:01:15,086: (clwpos.daemon_base) [INFO] background process finished: pid=415368

Also, some useful notes may be present in the user's log located at `/home/<username>/.clwpos/main.log`.

If the issue persists, or you cannot resolve it yourself, 
contact CloudLinux support and attach `/var/log/clwpos/daemon.log` and `/home/<username>/.clwpos/main.log` 
for further investigation.


### Troubleshooting

#### End-users of AccelerateWP Premium feature encounter Redis extension is not installed for selected php version
In order to make use of the AccelerateWP Premium Object Caching feature, the loaded Redis extension is required for the end-user's website.
End-users will not be able to activate the Object Caching feature until the Redis extension configuration is incomplete.

Corresponding incompatibility warning will be displayed in the control panel's User interface:

![Incompatibility dialog: Redis extension missing for selected PHP over My WordPress Sites](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPNoRedis.webp)

The Redis extensions are configured for all installed and supported PHP versions automatically:
* right after the AccelerateWP Premium suite is enabled
* by cron once a day

or you can trigger the utility manually:
```
/usr/sbin/enable_redis_for_panel_php
```

All errors will be displayed in standard output and logged into `/var/log/clwpos/main.log`.


**Ensuring the EA-PHP Redis extension is configured correctly**

1. Check Redis extension package is installed by running the following command

    ```
    rpm -q ea-phpXY-php-redis
    ```
    Install the corresponding extension if it is not present:
    ```
    yum install ea-phpXY-php-redis
    ```
    Consider the example for checking out and installing the Redis extension for `ea-php74`: 
    ```
    rpm -q ea-php74-php-redis
    yum install ea-php74-php-redis
    ```
2. Check Redis `ini` file is present by running the following command:
    ```
    ls /opt/cpanel/ea-phpXY/root/etc/php.d/ | grep 50-redis
    ```
    Consider the example for checking out Redis extension for `ea-php74`: 
    ```
    ls /opt/cpanel/ea-php74/root/etc/php.d/ | grep 50-redis
    ```
    Try reinstalling the package if `ini` file is missing.
3. Make sure the Redis module is loaded under a specific user by running the following command:
    ```
    su -c "php -m | grep redis" <username>
    ```


**Ensuring the ALT-PHP Redis extension is configured correctly**

1. Check if `redis.so` is present for a particular alt-php version:
    ```
    ls /opt/alt/phpXY/usr/lib64/php/modules | grep redis.so
    ```
    Consider the example for checking alt-php74 redis.so:
    ```
    ls /opt/alt/php74/usr/lib64/php/modules | grep redis.so
    redis.so
    ```
2. If the Redis module is missing:
   
   a. Install the `alt-phpXY-pecl-ext` package manually
   b. Run the Redis configuration script `/usr/share/cloudlinux/wpos/enable_redis_for_alt_php.py`
      
   All errors will be displayed in standard output and logged into `/var/log/clwpos/main.log`.
3. If the Redis module is present for a particular php version, but the incompatibility issue persists, re-check the following:
    
    a. Make sure the Redis module is loaded under user:
    ```
    su -c "php -m | grep redis" <username>
    ```
    b. Check the required extensions are enabled in `php.ini`:
    ```
    cat /opt/alt/phpXY/etc/php.ini | grep redis.so
    cat /opt/alt/phpXY/etc/php.ini | grep json.so
    cat /opt/alt/phpXY/etc/php.ini | grep igbinary.so
    ```
    
    c. Enable missing extensions manually.


#### End-users of AccelerateWP encounter PHP-related issues during feature activation
End-users may encounter PHP-related errors while activating the AccelerateWP features.

![Advice modal: PHP cannot load mbstring.so; Close and Try again over sites table](/images/cloudlinuxos/shared-pro/accelerate-wp/AWPBrokenPHP.webp)

The general examples of possible reasons are:
* broken PHP binaries
* missing PHP files
* etc.

To check that this issue is caused by PHP itself, call any PHP command, for example:
```
/opt/cpanel/ea-php80/root/usr/bin/php -i
```
And make sure that installed `ea-php80` packages are not broken using
`rpm -V <package_name>`.

Reinstall broken packages if found.

Consider the example issue (presented at the picture above) with broken `mbstring.so` for `ea-php80`:
```
/opt/cpanel/ea-php80/root/usr/bin/php -i
Segmentation fault (core dumped)  

rpm -V ea-php80 

rpm -V ea-php80-php-mbstring
S.5....T.    /opt/cpanel/ea-php80/root/usr/lib64/php/modules/mbstring.so
......G..  a /usr/lib/.build-id/9c/38ed78a6d401ff6dce059ccea51c95870d98c5  

yum reinstall ea-php80-php-mbstring
```

## MAx Cache documentation 

### Overview 

`mod_maxcache` is an Apache 2.4 module that directly serves static cache files without requiring any mod_rewrite rules in `.htaccess`. The module handles the entire cache lookup internally - computing the cache path, checking for file existence, and serving the static HTML directly.

This design eliminates per-request regex compilation in `.htaccess`, resulting in significantly faster cache delivery. The module is fully compatible with AccelerateWP's cache directory layout and can be used by any caching plugin that follows similar conventions.

AccelerateWP and W3 Total Cache both use this module to serve the correct static page without invoking PHP or writing complex RewriteRule-based configurations. This document summarizes the module's directives and describes how any page cache plugin can integrate with the same capabilities.

The module includes two independent subsystems: **cache serving** (serves pre-generated static HTML files, bypassing PHP) and **full .htaccess caching** (caches parsed `.htaccess` files in shared memory, eliminating per-request re-reading and re-parsing). Both are included in the same `ea-apache24-mod_maxcache` package and can be enabled independently.

:::warning Note:
MAx Cache is currently supported on cPanel control panels only. 

MAx Cache works on CloudLinux OS Solo, Admin and Shared Pro. On other editions the module loads but serves nothing, full .htaccess caching stays off, and the Apache error log shows a warning about an unsupported CloudLinux edition.
:::

### MAx Cache Installation

To install MAx Cache, run the following commands: 

```
yum install accelerate-wp cloudlinux-site-optimization-module libmaxcache 
```
```
yum install ea-apache24-mod_maxcache
``` 

| Package | Description |
| --- | --- |
| `ea-apache24-mod_maxcache` | Apache module with cache serving and full .htaccess caching subsystems |
| `libmaxcache` | Shared C library for device detection, WebP, cookie/QS handling |

After installation, the full .htaccess caching subsystem is enabled by default (`MaxCacheHtaccess On`). Change detection uses per-request `stat()` polling — no separate daemon is required.

### MAx Cache Activation Guide 

Use the following commands to manage MAx Cache on your server via the cloudlinux-awp-admin tool. 

When AccelerateWP is first installed on a site and a MAx Cache module is already on the server, the plugin turns MAx Cache on for that site automatically. Sites that already ran AccelerateWP before the module was installed stay off until you enable them.

:::tip Note on Prerequisites
**Important:** For either command to work, the AccelerateWP plugin must be installed and up-to-date on the WordPress sites you are targeting. Sites without it are skipped and listed as not installed. A MAx Cache module must also be installed and loaded in Apache or NGINX: otherwise `cloudlinux-awp-admin` exits with an error and changes no site. Old versions of the plugin do not support the current configuration. W3 Total Cache sites (2.11.0 or newer, Page Cache set to _Disk: Enhanced_) are not managed by these commands: enable MAx Cache from the plugin, see [Using MAx Cache with W3 Total Cache](/cloudlinuxos/shared-pro/#using-max-cache-with-w3-total-cache).
:::

#### 1. Bulk Activation (Server-Wide) 

Use this command to enable MAx Cache for all compatible websites on the server at once. 
```
cloudlinux-awp-admin maxcache --enable --all
```

**What this does:**

* **Mass Deployment:** Activates the MAx Cache feature directly on every compatible WordPress site hosted on the server.
* **Prerequisite:** Ensure the **AccelerateWP** plugin is updated on the target sites before running this. The configuration requires the latest plugin version to apply successfully.
* **W3 Total Cache sites:** The command acts on AccelerateWP only: a site that uses W3 Total Cache without AccelerateWP is listed under `accelerate_wp_plugin_not_installed`, and you activate MAx Cache for it in WordPress, see [Using MAx Cache with W3 Total Cache](/cloudlinuxos/shared-pro/#using-max-cache-with-w3-total-cache).

The command prints the lists `maxcache_enabled` (`maxcache_disabled` with `--disable`), `error`, `accelerate_wp_plugin_needs_to_be_updated` and `accelerate_wp_plugin_not_installed`. Entries have the form `user:domain:path`.

#### 2. Single Site Activation 

Use this command to enable MAx Cache for one domain. It applies to the WordPress installations found in that domain's document root and in its immediate subfolders, except a subfolder that is the document root of another domain. `--domain` is optional: with `--user` alone, the command does the same for every document root of that account.
```
cloudlinux-awp-admin maxcache --enable --user {USERNAME} --domain {USERDOMAIN} 
```

**Parameters:** 

* `--user {USERNAME}`: Replace `{USERNAME}` with the system username of the account (e.g., `john`).
* `--domain {USERDOMAIN}`: Replace `{USERDOMAIN}` with the specific domain name (e.g., `example.com`). 

A `--domain` value that matches no document root is also listed under `accelerate_wp_plugin_not_installed`.

Site owners can also use the **MAx Cache** toggle on the **Add-ons** tab of the AccelerateWP plugin, see [One-click AccelerateWP Add-ons](/user-docs/user-docs-shared-pro-cloudlinux/#one-click-acceleratewp-add-ons), or run `cloudlinux-awp-user maxcache --enable [--domain {USERDOMAIN}]` and `cloudlinux-awp-user maxcache --disable [--domain {USERDOMAIN}]`.

#### 3. Deactivation

Use `--disable` in place of `--enable` to turn MAx Cache off:
```
cloudlinux-awp-admin maxcache --disable --all
cloudlinux-awp-admin maxcache --disable --user {USERNAME} --domain {USERDOMAIN}
```

### Using MAx Cache with W3 Total Cache

W3 Total Cache ships a MAx Cache extension. It is part of the plugin, so there is nothing extra to install on the WordPress side.

:::tip Note
W3 Total Cache support requires W3 Total Cache **2.11.0** or newer on the site and MAx Cache **1.2.7** or newer on the server.
:::

#### Requirements and limits

* **W3 Total Cache 2.11.0 or newer.** It is the first release that includes the MAx Cache extension.
* **Page Cache must be set to Disk: Enhanced.** The module sends pages from Disk: Enhanced files only. A site that caches pages another way, such as Disk: Basic, Redis or Memcached, has to switch to use it.
* **cPanel only.** Other control panels are not supported yet.
* **MAx Cache module 1.2.7 or newer** on the server. The extension checks the version and stays off against an older module rather than write directives it cannot serve.
* **The site's `.htaccess` must be writable** by WordPress, or the directives never reach the module.
* **Some sites will decline.** Named user-agent, referrer and cookie-group rules are outside what the module can reproduce today. Those sites keep working, served by PHP.
* **Another plugin that moves W3 Total Cache's cache files or changes when a visitor may be served from cache** will also make the extension decline.

#### Enabling it

1. In WordPress, go to **Performance → General Settings** and set **Page Cache** method to **Disk: Enhanced**.
2. Go to **Performance → Extensions**, find **MAx Cache**, and activate it, or use the **Activate MAx Cache** button in the dashboard prompt. W3 Total Cache shows the prompt when the module is installed and the site's settings allow it.

The extension writes the module's directives into the site's `.htaccess` inside its own marked block, and removes them when it is deactivated. It reports its status on the same **Extensions** screen: it either activates or names the reason it declined.

#### Checking that it works

The module sets no response header of its own. To tell from the outside whether it served a page, or whether PHP served the same file, switch a header on for the site.

On Apache, add this to the site's `.htaccess`. Keep it outside any `<IfModule maxcache_module>` block: the extension declines to take over a MAx Cache block it did not write itself.

```
<IfModule mod_headers.c>
    Header always set X-CL-Served "1" "expr=%{HANDLER} == 'maxcache-cached-file'"
</IfModule>
```

On NGINX, add this to the server configuration instead:

```
add_header X-CL-Served $maxcache_status always;
```

Then request a cached page:

```
curl -sS -o /dev/null https://example.com/
curl -sS -o /dev/null -D - https://example.com/ | grep -i x-cl-served
```

On Apache the header is present only on a response the module served itself. On NGINX it carries `hit` when the module served the file, `miss` when it looked and found nothing, and `skip` when the request was not eligible; the header is absent when the module never looked at the request.

#### Troubleshooting

If the extension activates but pages are not served from cache, check in this order:

1. The `.htaccess` block exists. The extension writes it between `# BEGIN W3TC Page Cache MAx Cache` and the matching end marker. If the block is half-written the extension reports it and refuses to proceed; delete the lines and save the file.
2. `WP_CACHE` is `true` in `wp-config.php`.
3. The cache files exist. W3 Total Cache writes them under `wp-content/cache/page_enhanced/<host>/`.
4. The request is eligible. Logged-in visitors, POST requests and excluded URIs are served by PHP by design.

### Module Directives

Settings from several levels combine like this: `MaxCacheExclude*`, `MaxCacheMandatoryCookies`, `MaxCacheDynamicCookies`, `MaxCacheIgnoreHeaders`, `MaxCacheQSAllowedParams` and `MaxCacheQSIgnoredParams` are added to those of the parent level. `MaxCacheSuffixLiterals` combines per key: a key the lower level does not set keeps the parent's value, and `enc-gzip` and `enc-br` count as one key. All other directives, including `MaxCacheOptions`, take the value from the most specific level that sets them, so a `MaxCacheOptions` line in `.htaccess` replaces the one from the server configuration, even when it uses `+` or `-`.

#### MaxCache 

* **Syntax**: `MaxCache On|Off`
* **Default**: Off
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Enable/disable switch for cache serving. Full .htaccess caching has its own switch, `MaxCacheHtaccess`. When disabled, the module performs no cache-serving processing and immediately declines the request. When enabled, the module evaluates eligibility and serves cache files when found.
* **Example**: 
```
<IfModule maxcache_module>
    MaxCache On
</IfModule>
``` 

#### MaxCachePath

* **Syntax**: `MaxCachePath <template>`
* **Default**: none (required for cache serving)
* **Context**: .htaccess only
* **Description**: Defines the cache file path template using placeholders. This directive is required for the module to serve cache files. The template describes the full path under the document root where cache files are stored. On Apache the template must start with a literal directory, such as `/wp-content/cache/`. A template that starts with a placeholder is not served: requests go to PHP and an error is logged.
* **Placeholders**: 

| Placeholder | Description | Example Value |
|---|---|---|
| `{HTTP_HOST}` | Request hostname | `example.com` |
| `{REQUEST_URI}` | Request URI (trailing slashes trimmed) | `/article` |
| `{USER_SUFFIX}` | Per-user directory suffix | `-admin-abc123` or empty |
| `{USER_SHARED_SUFFIX}` | Shared logged-in suffix | `-loggedin-abc123` or empty |
| `{QS_SUFFIX}` | Query string suffix | `#color=red` or empty |
| `{MOBILE_SUFFIX}` | Mobile device suffix | `-mobile` or empty |
| `{SSL_SUFFIX}` | HTTPS suffix | `-https` or empty |
| `{WEBP_SUFFIX}` | WebP suffix. Set when the browser supports WebP and the page's cache directory has no `.no-webp` file. | `-webp` or empty |
| `{DYNAMIC_COOKIE_SUFFIX}` | Dynamic cookies suffix | `-USD-en` or empty |
| `{GZIP_SUFFIX}` | Gzip suffix | `_gzip` or empty |
| `{SLASH_SUFFIX}` | Suffix emitted when the request URI ends in `/`. The literal it emits is set by `MaxCacheSuffixLiterals slash=` (no built-in default). Requires `ea-apache24-mod_maxcache` 1.2.6 or newer. | per `slash=` or empty |
| `{ENC_SUFFIX}` | Compression-encoding suffix covering both gzip and brotli. The literals are set by `MaxCacheSuffixLiterals enc-gzip=` / `enc-br=`. Supersedes `{GZIP_SUFFIX}`, which is gzip-only. Requires `ea-apache24-mod_maxcache` 1.2.6 or newer. | `_gzip` / `_br` or empty |
* **Example** (standard cache layout): 
```
MaxCachePath /wp-content/cache/{HTTP_HOST}{USER_SUFFIX}{REQUEST_URI}{QS_SUFFIX}/index{MOBILE_SUFFIX}{SSL_SUFFIX}{WEBP_SUFFIX}{DYNAMIC_COOKIE_SUFFIX}.html{GZIP_SUFFIX}
``` 
This produces cache file paths like:
* `/wp-content/cache/example.com/article/index-https-webp.html_gzip`
* `/wp-content/cache/example.com-admin-secret/index-mobile-https.html` 

#### MaxCacheSuffixLiterals

* **Syntax**: `MaxCacheSuffixLiterals slash=<literal> ssl=<literal> enc-gzip=<literal> enc-br=<literal>`
* **Default**: `ssl=-https`; the other literals unset
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Sets the exact bytes the `{SLASH_SUFFIX}`, `{SSL_SUFFIX}` and `{ENC_SUFFIX}` placeholders emit, so the module can reproduce a plugin's own cache-filename scheme byte for byte (for example, W3 Total Cache's layout differs from AccelerateWP's). Only the keys you pass take effect; a key you leave out keeps its built-in behavior. The directive is **all-or-nothing per line**: one unknown token, or `slash=` with an empty value, rejects the whole line. The result of a rejected line in `.htaccess` differs by server. Apache treats it as a configuration error, so requests under that `.htaccess` get a 500 response until the line is fixed. On NGINX the `maxcache-nginx-configd` daemon skips the line, as if it were not there. Requires `ea-apache24-mod_maxcache` 1.2.6 or newer.
* **Keys**: 

| Key | Placeholder | Notes |
|---|---|---|
| `slash` | `{SLASH_SUFFIX}` | Emitted when the request URI ends in `/`. No built-in default, so it is required if `{SLASH_SUFFIX}` is used. |
| `ssl` | `{SSL_SUFFIX}` | Omitted = built-in `-https`. |
| `enc-gzip` | `{ENC_SUFFIX}` (gzip) | Literal for a gzip-encoded variant. No built-in default: `{ENC_SUFFIX}` needs at least one of `enc-gzip` and `enc-br`. Without them the template is refused and requests go to PHP. |
| `enc-br` | `{ENC_SUFFIX}` (brotli) | Literal for a brotli-encoded variant. Preferred over gzip when the client accepts both. Leave a key out if the plugin writes no such file. |

* **Example**:
```
MaxCacheSuffixLiterals ssl=_ssl enc-gzip=_gzip enc-br=_brotli
```

#### MaxCacheOptions

* **Syntax**: `MaxCacheOptions [+-]TabletAsMobile [+-]SkipCacheOnMobile [+-]ExportVars [+-]FoldQSIgnoredCase`
* **Default**: `-TabletAsMobile -SkipCacheOnMobile -ExportVars -FoldQSIgnoredCase`
* **Context**: server config, virtual host, directory, .htaccess
* **Options**: 

| Option | Description |
|---|---|
| `TabletAsMobile` | Treat tablets as mobile devices for both the `-mobile` filename suffix (when `{MOBILE_SUFFIX}` is used) and the `SkipCacheOnMobile` gate. Without `SkipCacheOnMobile`, this option still matters: it changes whether tablets use the `-mobile` cache variant. |
| `SkipCacheOnMobile` | Never serve cached content to mobile devices (and tablets, if `TabletAsMobile` is also enabled). |
| `ExportVars` | Export `CL_DEVICE_TYPE` and `CL_SUPPORTS_WEBP` to subprocess_env| 
| `FoldQSIgnoredCase` | Match the names in `MaxCacheQSIgnoredParams` case-insensitively. Enable it when the plugin screens the query string with a case-insensitive expression (so `FBCLID` folds onto `fbclid`); leave it off to match byte for byte, as a PHP plugin comparing `$_GET` keys does. Requires `ea-apache24-mod_maxcache` 1.2.6 or newer. |

* **Description**: Fine-tunes mobile/tablet and query-string behavior. The `ExportVars` option provides environment variables for use in `RewriteRule`: `%{ENV:CL_DEVICE_TYPE}` and `%{ENV:CL_SUPPORTS_WEBP}`. `CL_DEVICE_TYPE` is `mobile`, `tablet` or `desktop`; `CL_SUPPORTS_WEBP` is `1` or `0`. The environment variables are set only for requests that passed `MaxCacheIgnoreHeaders` and the URI, User-Agent and cookie checks. Apache expressions can read `%{CL_DEVICE_TYPE}` and `%{CL_SUPPORTS_WEBP}` without this option, for example `RewriteCond expr "%{CL_DEVICE_TYPE} == 'mobile'"`. We recommend to simply use `MaxCachePath` instead. A name without a prefix enables the option, the same as `+`. On Apache, write either all names with a prefix or all without one: a line that mixes the two forms is a configuration error.
* **Example**: 
```
# Treat tablets as mobile
MaxCacheOptions +TabletAsMobile

# Skip cache for all mobile devices
MaxCacheOptions +SkipCacheOnMobile +TabletAsMobile 
``` 

#### MaxCacheExcludeURI 

* **Syntax**: `MaxCacheExcludeURI "<regex>"`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Excludes requests whose URI matches the given regex pattern (case-insensitive). Multiple directives can be specified; if any pattern matches, the request is not served from cache. The query string is not part of the match, so a pattern cannot exclude by query parameter.
    * **Important**: Unlike RewriteCond rules that use `!` for negation, this directive uses **positive matching** — URIs that match are excluded. 
    * **Performance tip**: Using `MaxCacheExcludeURI` patterns like `/(?:wp-content|wp-includes)/` is more efficient than wrapping directives in `<If "%{REQUEST_URI} !~ ...">` blocks. The module checks URI exclusions early and declines immediately, avoiding further processing.
* **Example**:
```
# Exclude wp-content, wp-includes, feeds, embeds, and REST API (single efficient pattern)
MaxCacheExcludeURI "/(?:wp-content|wp-includes)/|/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(index.php/)?(.*)wp-json(/.*|$)"

# Exclude WooCommerce cart and checkout
MaxCacheExcludeURI "^/(cart|checkout|my-account)(/|$)"
``` 

#### MaxCacheExcludeUA 

* **Syntax**: `MaxCacheExcludeUA "<regex>"`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Excludes requests from User-Agents that match the given regex pattern (case-insensitive). Commonly used to exclude bots that should see fresh content.
* **Example**:
```
# Exclude Facebook and WhatsApp crawlers
MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"
``` 

#### MaxCacheExcludeCookie 

* **Syntax**: `MaxCacheExcludeCookie "<regex>"`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Excludes requests whose raw `Cookie` header matches the given regex pattern (case-insensitive). Used to bypass cache for logged-in users or users with specific session cookies.
* **Example**: 
```
# Exclude logged-in users, password-protected posts, etc.
MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)" 
``` 

#### MaxCacheMandatoryCookies 

* **Syntax**: `MaxCacheMandatoryCookies <cookie1> [<cookie2> ...]`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Declares cookie names that **must be present** in the request for cache serving to occur. If any mandatory cookie is missing, the request falls back to PHP. Useful for gated content or opt-in caching scenarios. Names are separated by spaces or `|` and must match the cookie name exactly.
* **Example**:  
```
# Only serve cache if user has accepted cookies
MaxCacheMandatoryCookies cookie_consent 
``` 

#### MaxCacheDynamicCookies 

* **Syntax**: `MaxCacheDynamicCookies <token> [<token> ...]`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Declares cookie names whose values become part of the cache filename via `{DYNAMIC_COOKIE_SUFFIX}`. Supports both scalar cookies (`currency`) and nested cookies (`preferences[language]`). On Apache, tokens may also be separated by `|`. On NGINX, separate them with spaces only.
* **Normalization**:
    * Cookie values are sanitized to `[A-Za-z0-9_-]` (others become `-`)
    * Case and underscores are preserved
    * Each value is prefixed with `-`
* **Example**:
```
# Cache varies by currency and language
MaxCacheDynamicCookies currency language

# Request with Cookie: currency=USD; language=en_US
# Results in suffix: -USD-en_US
# Full filename: index-https-USD-en_US.html
```

#### MaxCacheQSAllowedParams 

* **Syntax**: `MaxCacheQSAllowedParams <param1> [<param2> ...]`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Declares query parameters that enable query-string cache variants. When at least one allowlisted parameter is present, the module:
    * Removes any keys listed in `MaxCacheQSIgnoredParams`
    * Sorts remaining keys ascending
    * Builds a normalized query string
    * Appends `#<normalized_query>` to the cache directory path via `{QS_SUFFIX}`
    * Normalization works like this: names and values are percent-decoded and re-encoded as PHP `urlencode()` does (a space becomes `+`), with lowercase hexadecimal in `%xx`. Dots and spaces in a name become `_`. A parameter with no value gets `=`. For a repeated parameter the last value is kept, except that `name[]` becomes `name[0]`, `name[1]` and so on, with the brackets encoded. Parameters that are neither allowed nor ignored stay in the key. A query string longer than 4096 bytes is not served from cache.
    * If parameters remain after removing the ignored ones and none of them is allowlisted, the request is not served from cache (falls back to PHP). If every parameter is ignored, the base page is served.
* **Example:**
```
# Allow caching for search and pagination
MaxCacheQSAllowedParams s paged

# Request: /search/?s=hello&paged=2
# Cache path includes: #paged=2&s=hello
```

#### MaxCacheQSIgnoredParams

* **Syntax**: `MaxCacheQSIgnoredParams <param1> [<param2> ...]`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Declares query parameters that are removed from the cache key. These parameters never affect cache variants—they're stripped before the query string is normalized.
* **Example**:
```
MaxCacheQSAllowedParams color

# Ignore tracking parameters
MaxCacheQSIgnoredParams utm_source utm_medium utm_campaign fbclid gclid

# Request: /products/?color=red&utm_source=google
# Cache key uses only: #color=red
```

#### MaxCacheIgnoreHeaders

* **Syntax**: `MaxCacheIgnoreHeaders "Header-Name: Substring"`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Skip cache serving for requests carrying specific headers. The header name is matched case-insensitively and the value as a case-sensitive substring. An entry without a colon or without a value never matches, so it cannot test only that a header is present.
* **Example**:
```
# Don't serve cache for AJAX requests
MaxCacheIgnoreHeaders "X-Requested-With: XMLHttpRequest"
```

#### MaxCacheLoggedHash

* **Syntax**: `MaxCacheLoggedHash "<secret_key>"`
* **Default**: none
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Sets the secret key used for logged-in user cache directories.
* **Example**:
```
MaxCacheLoggedHash "your-secret-key"
``` 

#### MaxCacheTrustXForwardedProto

* **Syntax**: `MaxCacheTrustXForwardedProto On|Off`
* **Default**: Off
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Honor the `X-Forwarded-Proto` request header when choosing the `-https` (`{SSL_SUFFIX}`) cache variant. Off by default: on a plain-HTTP listener the header is client-spoofable, so without a trusted upstream proxy that pins it, the module ignores it and uses the actual connection scheme. Enable it only behind a proxy you control that sets this header.
* **Example**:
```
MaxCacheTrustXForwardedProto On
```

#### MaxCacheTrustCloudFront

* **Syntax**: `MaxCacheTrustCloudFront On|Off`
* **Default**: Off
* **Context**: server config, virtual host, directory, .htaccess
* **Description**: Honor the `CloudFront-Is-Mobile-Viewer` / `CloudFront-Is-Tablet-Viewer` / `CloudFront-Is-Desktop-Viewer` request headers for device classification. Off by default: without an upstream CloudFront tier pinning these headers they are client-spoofable and could poison the `-mobile` cache variant. Enable it only when CloudFront sits in front of the origin.
* **Example**:
```
MaxCacheTrustCloudFront On
```

### Integration Guide for Plugin Developers 

This guide walks you through integrating `mod_maxcache` with your caching plugin. We'll start with the absolute basics and progressively add features until we reach a battle-tested production configuration. 

:::tip Philosophy:  
Each step builds on the previous one. Copy the final configuration that matches your needs, or follow along to understand how each piece works. 
:::

#### Step 1: Basic Caching
The simplest possible configuration — just two lines to start serving cached pages:
```
<IfModule maxcache_module>
    MaxCache On
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index.html
</IfModule>
```

**What this does**:
* Serves `/wp-content/cache/example.com/about-us/index.html` for requests to `https://example.com/about-us/`
* Falls through to PHP if the cache file doesn't exist

**Cache path breakdown**: 
| Request | Cache File |
|---|---|
| `https://example.com/`  | `/wp-content/cache/example.com/index.html` |
| `https://example.com/blog/`  | `/wp-content/cache/example.com/blog/index.html` |
| `https://example.com/products/widget/` | `/wp-content/cache/example.com/products/widget/index.html` |

####  Step 2: HTTPS Awareness with {SSL_SUFFIX} 

Most sites serve different content (or at least different URLs) over HTTP vs HTTPS. Add `{SSL_SUFFIX}` to create separate cache files: 
```
<IfModule maxcache_module>
    MaxCache On
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{SSL_SUFFIX}.html
</IfModule>
```
**What changes**:
* HTTPS requests → `index-https.html`
* HTTP requests → `index.html`

| Request | Cache File |
|---|---|
| `https://example.com/` | `.../example.com/index-https.html` |
| `http://example.com/` | `.../example.com/index.html` |

#### Step 3: Mobile-Optimized Caching with {MOBILE_SUFFIX} 

Serve different cached pages to mobile devices—critical for sites with responsive designs that differ significantly between desktop and mobile: 
```
<IfModule maxcache_module>
    MaxCache On
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html
</IfModule>
``` 
**What changes**:
* Desktop requests → `index-https.html`
* Mobile requests → `index-mobile-https.html`

The module uses intelligent User-Agent detection to identify mobile devices. No configuration needed — it just works.

| Device | Request | Cache File |
|---|---|---|
| Desktop | `https://example.com/` | `index-https.html` |
| iPhone | `https://example.com/` | `index-mobile-https.html` |
| iPad | `https://example.com/` | `index-https.html` (tablets = desktop by default) |

:::tip Tip: 
Want tablets treated as mobile? Add `MaxCacheOptions +TabletAsMobile` 
:::

#### Step 4: Gzip Compression Support 

Serve pre-compressed cache files for faster delivery. Just add the gzip suffix: 

```
<IfModule maxcache_module>
    MaxCache On
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule>
```

**What changes**:
* Cache files now end with `.html_gzip` for browser which support gzip encoding
* Apache serves these with proper `Content-Encoding: gzip` headers
* Browsers decompress automatically — users see faster load times
* Clients without gzip support still get non-compressed `.html` cache files

Add a MIME type for the gzip files, because Apache does not recognize the `.html_gzip` extension:
```
<IfModule mod_mime.c>
    AddType text/html .html_gzip
</IfModule>
```

#### Step 5: Protecting Dynamic Content with Exclusions 

Not everything should be cached. Add exclusion rules to bypass the cache for dynamic content: 
```
<IfModule maxcache_module>
    MaxCache On

    # Bypass cache for feeds, embeds, REST API, and WordPress internals
    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```

**What this excludes**:

| Pattern | Matches |
|---|---|
| `/feed/` | RSS/Atom feeds at any level |
| `/embed/` | Embed endpoints |
| `/wp-content/`, `/wp-includes/` | Static assets (let Apache handle directly) |
| `/wp-json/` | REST API calls |

:::tip 
Why positive matching? Unlike RewriteCond's `!` negation, `MaxCacheExcludeURI` uses positive matching — patterns that match are _excluded_. This is more intuitive: "exclude URIs that look like this." 
:::

#### Step 6: Handling Bots and Crawlers 

Some bots need fresh content. Exclude them by User-Agent:
```
<IfModule maxcache_module>
    MaxCache On

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"

    # Facebook and WhatsApp crawlers should see fresh content for link previews
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule>
```

#### Step 7: Logged-In Users and Session Cookies 

Exclude users with active sessions—they need dynamic, personalized content:
```
<IfModule maxcache_module>
    MaxCache On

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"

    # Bypass cache for logged-in users and special sessions
    MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```
**Cookies that bypass cache**:
| Cookie Pattern | Meaning |
|---|---|
| `wordpress_logged_in_*` | Logged-in WordPress users |
| `wp-postpass_*` | Password-protected post access |
| `wptouch_switch_toggle` | Mobile theme switcher |
| `comment_author_*` | Users who've commented (name/email remembered) |

#### Step 8: Query String Intelligence with {QS_SUFFIX} 

By default, URLs with query strings bypass the cache. But some query strings _should_ be cached — like search results or paginated content. 
``` 
<IfModule maxcache_module>
    MaxCache On

    # Cache these query parameters (search, pagination, language)
    MaxCacheQSAllowedParams lang s permalink_name lp-variation-id

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"
    MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    # Add {QS_SUFFIX} to include query string in cache path
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}{QS_SUFFIX}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```
**How query strings become cache paths:**
| Request | Cache Directory |
|---|---|
| `/?s=hello` | `.../example.com/#s=hello/` |
| `/?lang=en&s=test` | `.../example.com/#lang=en&s=test/` |
| `/cat?s=hello` | `.../example.com/cat#s=hello/` |
| `/?random=xyz` | ❌ _Not cached (param not in allowlist)_ |

The `/` before `#` is present only when the request URI ends in `/`.

:::tip Key insight:  
Only requests with at least one allowed parameter get a query-string variant. A query string made up only of `MaxCacheQSIgnoredParams` names is served the base page. Other query strings fall through to PHP.
:::

#### Step 9: Stripping Tracking Parameters 

Marketing tools add tracking parameters (utm_source, fbclid, etc.) that create cache pollution. Strip them: 
``` 
<IfModule maxcache_module>
    MaxCache On

    MaxCacheQSAllowedParams lang s permalink_name lp-variation-id

    # These parameters are stripped before computing the cache key
    MaxCacheQSIgnoredParams utm_source utm_medium utm_campaign fbclid gclid

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"
    MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}{QS_SUFFIX}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule>
```

**The magic:**
| Request | Effective Cache Key |
|---|---|
| `/?s=hello&utm_source=google` | `#s=hello (utm_source stripped)` |
| `/?fbclid=abc123` | Base page, no suffix (every parameter is ignored) |
| `/?s=test&gclid=xyz&lang=en` | `#lang=en&s=test (gclid stripped, sorted)` |

#### Step 10: Behavior Fine-Tuning with `MaxCacheOptions`
Control mobile handling and enable environment variable export:
```
<IfModule maxcache_module>
    MaxCache On

    # -SkipCacheOnMobile: Serve cache to mobile (default)
    # -TabletAsMobile: Tablets use desktop cache (default)
    MaxCacheOptions -SkipCacheOnMobile -TabletAsMobile

    MaxCacheQSAllowedParams lang s permalink_name lp-variation-id
    MaxCacheQSIgnoredParams utm_source utm_medium utm_campaign fbclid gclid

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"
    MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}{QS_SUFFIX}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule>
```

**Options explained:**
| Option | Effect |
|---|---|
| `-SkipCacheOnMobile` | Mobile devices ARE served from cache (default) |
| `+SkipCacheOnMobile` | Mobile devices always hit PHP |
| `-TabletAsMobile` | Tablets use desktop cache variant (default) |
| `+TabletAsMobile` | Tablets use mobile cache variant |
| `+ExportVars` | Provides `%{ENV:CL_DEVICE_TYPE}` and `%{ENV:CL_SUPPORTS_WEBP}` for use in `.htaccess`. Use only if you rely on `RewriteRule` to build up cache file paths (not recommended) | 

#### Production-Ready Configuration 

Here's the complete, battle-tested configuration with comprehensive tracking parameter coverage: 
```
<IfModule maxcache_module>
    MaxCache On
    MaxCacheOptions -SkipCacheOnMobile -TabletAsMobile

    MaxCacheQSAllowedParams lang s permalink_name lp-variation-id

    MaxCacheQSIgnoredParams utm_source utm_medium utm_campaign utm_expid utm_term utm_content utm_id utm_source_platform utm_creative_format utm_marketing_tactic mtm_source mtm_medium mtm_campaign mtm_keyword mtm_cid mtm_content pk_source pk_medium pk_campaign pk_keyword pk_cid pk_content fb_action_ids fb_action_types fb_source fbclid campaignid adgroupid adid gclid age-verified ao_noptimize usqp cn-reloaded _ga sscid gclsrc _gl mc_cid mc_eid _bta_tid _bta_c trk_contact trk_msg trk_module trk_sid gdfms gdftrk gdffi _ke _kx redirect_log_mongo_id redirect_mongo_id sb_referer_host mkwid pcrid ef_id s_kwcid msclkid dm_i epik pp gbraid wbraid ssp_iabi ssp_iaba gad vgo_ee gad_source gad_campaignid onlywprocket srsltid gadid fbadid

    MaxCacheExcludeURI "/(?:.+/)?feed(?:/(?:.+/?)?)?$|/(?:.+/)?embed/|/(?:wp-content|wp-includes)/|/(index.php/)?(.*)wp-json(/.*|$)"
    MaxCacheExcludeUA "^(facebookexternalhit|WhatsApp).*"
    MaxCacheExcludeCookie "(wordpress_logged_in_.+|wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}{QS_SUFFIX}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```
**What's in that massive `MaxCacheQSIgnoredParams` list?**
| Category | Parameters |
|---|---|
| Google Analytics | `utm_*`, `gclid`, `gclsrc`, `_ga`, `_gl`, `gad*` |
| Facebook | `fb_*`, `fbclid`, `fbadid` |
| Microsoft | `msclkid`, `s_kwcid` |
| Matomo | `mtm_*`, `pk_*` |
| Email Marketing | `mc_cid`, `mc_eid`, `_bta_*`, `trk_*`, `_ke`, `_kx` |
| Affiliate/Misc | `epik`, `gbraid`, `wbraid`, `srsltid`, and more | 

#### Bonus: Advanced Configurations 

##### Per-User Cache for Logged-In Users 

Enable caching for logged-in users with per-user cache directories: 
```
<IfModule maxcache_module>
    MaxCache On

    # Must match your plugin's secret_cache_key option
    MaxCacheLoggedHash "your-secret-key-here"

    # Remove wordpress_logged_in_ from exclusions to enable per-user cache
    MaxCacheExcludeCookie "(wp-postpass_|wptouch_switch_toggle|comment_author_|comment_author_email_)"

    # {USER_SUFFIX} creates per-user directories like: example.com-alice-abc123/
    MaxCachePath /wp-content/cache/{HTTP_HOST}{USER_SUFFIX}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```

##### Dynamic Cookie Variations (Currency/Language) 

Cache different versions based on cookie values: 
```
<IfModule maxcache_module>
    MaxCache On

    # Cache varies by these cookie values
    MaxCacheDynamicCookies currency language

    # {DYNAMIC_COOKIE_SUFFIX} adds -USD-en style suffixes
    MaxCachePath /wp-content/cache/{HTTP_HOST}{REQUEST_URI}/index{MOBILE_SUFFIX}{SSL_SUFFIX}{DYNAMIC_COOKIE_SUFFIX}.html{GZIP_SUFFIX}
</IfModule> 
```
**Result**: `Cookie: currency=USD; language=en` → `index-https-USD-en.html_gzip`

### Cache Path Construction 

For a complete understanding, here's how the module builds cache paths: 

1. Eligibility checks (in order):
    - Is `MaxCache` On?
    - Is request method `GET`?
    - Is the URI outside `/wp-admin/`? (never served from cache)
    - Do any `MaxCacheIgnoreHeaders` match?
    - Do any `MaxCacheExcludeURI` patterns match?
    - Do any `MaxCacheExcludeUA` patterns match?
    - Do any `MaxCacheExcludeCookie` patterns match?
    - Are all `MaxCacheMandatoryCookies` present?
    - Is `MaxCacheOptions +SkipCacheOnMobile` enabled and the device mobile (or a tablet, with `+TabletAsMobile`)?
    - For query strings: after removing `MaxCacheQSIgnoredParams`, does any parameter remain, and if so is at least one of them in `MaxCacheQSAllowedParams`? (if none remains, the base page is used; if none is allowed, the request is declined)

2. Template evaluation (lazy, only if eligible):
    - Parse `MaxCachePath` into segments
    - The template must begin with a literal path such as `/wp-content/cache/`, not a placeholder; otherwise the request is declined and an error is logged.
    - Evaluate each placeholder as needed
    - Build complete cache URI

3. File lookup:
    - Construct filesystem path: `<DocumentRoot><cache_uri>`
    - Check if file exists and is a regular file
    - If found: rewrite request to serve static file
    - If not found: decline (request falls through to PHP) 

To see which file the module looks for, set `LogLevel maxcache_module:trace5` in the Apache configuration, restart Apache, repeat the request and look in the Apache error log for `MaxCache: candidate cache path=`, `MaxCache: cache HIT` and `MaxCache: cache MISS`. Trace logging is verbose: remove the setting when you finish.

### Performance Notes 

The module is designed for maximum performance:
* **No RewriteRule parsing**: The module handles cache logic internally, avoiding per-request regex compilation in `.htaccess`
* **Lazy evaluation**: Template placeholders are only evaluated for eligible requests
* **Regex caching**: Exclusion patterns are compiled once and cached across requests
* **Early exit**: Non-cacheable requests (wrong method, excluded, etc.) exit quickly without file I/O

Benchmarks show significant improvements over RewriteRule-based caching, especially for high-traffic sites with complex `.htaccess` configurations. 

### AccelerateWP plugin limitation 

MAx Cache will not work in AccelerateWP when:
* The site is a WordPress Multisite (the MAx Cache .htaccess block is skipped).
* The site language is Korean (ko_KR) (the MAx Cache .htaccess block is skipped).
* Using the AccelerateWP PHP filter to replace dots with underscores.
* Using the AccelerateWP PHP filter forces the full path to cache files instead of using DOCUMENT_ROOT. 
* The site's `.htaccess`, or its directory when the file does not exist, is not writable by the user WordPress runs as. The enable command still lists such a site under `maxcache_enabled`, so check that the block is in `.htaccess`.

### Full .htaccess caching

Full .htaccess caching is the second subsystem of `mod_maxcache`. It caches parsed `.htaccess` files in shared memory, so Apache does not re-read and re-parse them from disk on every request. On shared-hosting servers with thousands of sites, this eliminates thousands of `.htaccess` file opens and reads per second.

Full .htaccess caching benefits **all** `.htaccess`-heavy sites regardless of whether MAx Cache page caching is enabled.

#### How it works

By default, Apache re-reads and re-parses `.htaccess` files from disk on every request. On shared-hosting servers with thousands of sites, this creates significant disk I/O overhead. Full .htaccess caching parses each `.htaccess` once (on first request) and stores the result in shared memory so all Apache workers can reuse it without re-reading and re-parsing the file. The cache populates lazily as traffic arrives.

#### Change detection

Full .htaccess caching detects `.htaccess` changes through per-request `stat()` polling. Each cached entry on the current request path is checked against disk when its per-entry timer expires (controlled by `MaxCacheHtaccessRevalidateInterval`).

| `MaxCacheHtaccessRevalidateInterval` | Detection latency | Trade-off |
| --- | --- | --- |
| `0` (default) | Immediate (next request) | Every request `stat()`s each cached directory on its path |
| `N` seconds | Up to `N` seconds | Fewer `stat()` syscalls on busy paths, slower change pick-up |

With the default value of `0`, any `.htaccess` create, modify, or delete is detected on the very next request through that directory — no separate daemon is required.

#### Configuration directives

All full .htaccess caching directives go inside `<IfModule mod_maxcache.c>` in the Apache configuration. Full .htaccess caching is configured in `/etc/apache2/conf.d/maxcache_htaccess.conf`.

The older `MaxCacheHTCache*` directive names and the `htcache-status` handler still work, but they log a deprecation warning. Use the `MaxCacheHtaccess*` names and `maxcache-htaccess-status`.

#### MaxCacheHtaccess

* **Syntax**: `MaxCacheHtaccess On|Off`
* **Default**: On (in shipped config)
* **Context**: server config, virtual host
* **Description**: Master enable/disable switch for the full .htaccess caching subsystem.

`MaxCacheHtaccess On` in a virtual host takes effect only when it is also on at the server level, as in the shipped `maxcache_htaccess.conf`.

#### MaxCacheHtaccessRevalidateInterval

* **Syntax**: `MaxCacheHtaccessRevalidateInterval <seconds>`
* **Default**: 0
* **Range**: 0–3600
* **Context**: server config, virtual host
* **Description**: Minimum seconds between `mtime` revalidation checks per cached entry on the request path. With the default of `0`, each entry is `stat()`'d on every request through that path for immediate change detection. Larger values reduce `stat()` syscall traffic on busy paths at the cost of slower pick-up of `.htaccess` edits.

#### MaxCacheHtaccessEntries

* **Syntax**: `MaxCacheHtaccessEntries <count>`
* **Default**: 50000
* **Range**: 10–500000
* **Context**: server config (accepted in a virtual host, but the value is read from the main server configuration only)
* **Description**: Maximum number of cached `.htaccess` entries in shared memory. When this limit is reached, new directories fall back to Apache's standard processing.

#### MaxCacheHtaccessMemorySize

* **Syntax**: `MaxCacheHtaccessMemorySize <MB>`
* **Default**: auto (derived from `MaxCacheHtaccessEntries`)
* **Range**: 1–4096
* **Context**: server config (accepted in a virtual host, but the value is read from the main server configuration only)
* **Description**: Shared memory arena size in megabytes. Normally sized automatically — only set this if you see `maxcache-htaccess: arena memory exhausted` in the error log. Two arenas of this size are created, plus a patch pool (`Patch Pool` in the status output) of a quarter of this size, at least 1 MB. The automatic size is 8 KB per entry in `MaxCacheHtaccessEntries`, between 16 MB and 4096 MB.

#### MaxCacheHtaccessExclude

* **Syntax**: `MaxCacheHtaccessExclude <path> [path2] ...`
* **Default**: none
* **Context**: server config, virtual host
* **Description**: Exclude directory trees from full .htaccess caching. The path is matched as a prefix.
* **Example**:
```
MaxCacheHtaccessExclude /home/staging /tmp
```

#### MaxCacheHtaccessMaxFileSize

* **Syntax**: `MaxCacheHtaccessMaxFileSize <KB>`
* **Default**: 256
* **Range**: 0–10240
* **Context**: server config (accepted in a virtual host, but the value is read from the main server configuration only)
* **Description**: Maximum `.htaccess` file size (in KB) that full .htaccess caching will process. Files exceeding this limit are skipped and served via Apache's standard processing. Set to `0` for unlimited.

#### MaxCacheHtaccessMaxEntriesPerDocroot

* **Syntax**: `MaxCacheHtaccessMaxEntriesPerDocroot <count>`
* **Default**: 256
* **Range**: 0–100000
* **Context**: server config (accepted in a virtual host, but the value is read from the main server configuration only)
* **Description**: Maximum cached entries under a single document root. Prevents one user from monopolizing the shared cache on multi-tenant servers. Set to `0` for unlimited (the global `MaxCacheHtaccessEntries` limit still applies).

#### Configuration examples

##### Minimal setup

```
MaxCacheHtaccess On
```

Enables full .htaccess caching globally with default settings (50,000 max entries, revalidation on every request).

##### Production shared hosting

For a server with ~5,000 WordPress sites:

```
<IfModule mod_maxcache.c>
    MaxCacheHtaccess On
    MaxCacheHtaccessEntries 100000
</IfModule>
```

##### Per-vhost with exclusions

```
<VirtualHost *:443>
    ServerName example.com
    DocumentRoot /home/example/public_html

    MaxCacheHtaccess On
    MaxCacheHtaccessExclude /home/example/public_html/tmp
</VirtualHost>
```

##### Disable full .htaccess caching for a specific vhost

Enable globally but opt out specific vhosts:

```
# httpd.conf (global)
MaxCacheHtaccess On

<VirtualHost *:443>
    ServerName staging.example.com
    DocumentRoot /home/staging/public_html
    MaxCacheHtaccess Off
</VirtualHost>
```

#### Status endpoint

Full .htaccess caching provides a status handler for monitoring. To enable it, add a `<Location>` block to your Apache configuration:

```
<Location /maxcache-htaccess-status>
    SetHandler maxcache-htaccess-status
    Require local
</Location>
```

Restart Apache (`systemctl restart httpd`), then query it:

```
curl -s http://localhost/maxcache-htaccess-status
```

Example output:

```
MaxCache Htaccess Caching Status
================================

Mode: lazy on-demand
Enabled: yes
Ready: yes
Entries: 1234 / 50000
Lazy compiles: 5678
PCRE mode: shared (GOT patched)
GOT saves: 4 / 256

Arena Architecture: Base + Patch Pool + Shadow
Active Base: Arena A
Arena size: 390MB each (x 2)
Arena usage: 8192KB / 390MB (2%)
Patch Pool: 256KB / 97MB used (0%)
Compacting: no
Compaction threshold: 80%

Arena A: allocated
Arena B: allocated
Patch Pool: allocated

Revalidate interval: 0s (per-request stat)

Cache (global):
  Hits:     45000
  Misses:   1234

Cache (this process):
  Hits:     1500
  Misses:   40
  Hit rate: 97.3%

Cached directories:
  (Total cached: 1234 entries)
```

Key fields to check:

| Field | Healthy value | Problem indicator |
| --- | --- | --- |
| Enabled | `yes` | `no` — full .htaccess caching is turned off in config |
| Ready | `yes` | `no` — engine failed to initialize, or this CloudLinux edition is not supported. Check the Apache error log. |
| Entries | below max | at max — increase `MaxCacheHtaccessEntries` |
| Arena usage | below 90% | above 90% — increase `MaxCacheHtaccessMemorySize` |
| Hits | increasing | staying at 0 — full .htaccess caching is not serving cached results |

:::warning
The status endpoint should be restricted to localhost or trusted IPs. Remove or restrict the `<Location>` block in production.
:::

#### Troubleshooting

| Check | Command | Expected |
| --- | --- | --- |
| Module loaded? | `httpd -M 2>&1 \| grep maxcache` | `maxcache_module` listed |
| Config valid? | `httpd -t` | `Syntax OK` |
| File too large? | `wc -c /path/to/.htaccess` | Under 256 KB (default `MaxCacheHtaccessMaxFileSize`) |
| Path excluded? | `grep MaxCacheHtaccessExclude /etc/apache2/conf.d/maxcache_htaccess.conf` | Path not listed |
| Log: `maxcache-htaccess: entry limit reached (50000/50000), skipping /path` | Cache is full — increase `MaxCacheHtaccessEntries` | Remaining directories use standard Apache processing |
| Log: `maxcache-htaccess: per-docroot entry limit reached (256/256) for /home/user` | Single user filled their quota — increase `MaxCacheHtaccessMaxEntriesPerDocroot` | Other users are not affected |
| Log: `maxcache-htaccess: arena memory exhausted (400MB/400MB)` | Shared memory arena is full — increase `MaxCacheHtaccessMemorySize` | Restart Apache after changing |

If changes must take effect immediately, restart Apache: `systemctl restart httpd`.

## MAx Cache for NGINX

### Overview

MAx Cache for NGINX (`ea-nginx-maxcache`) is the NGINX counterpart of the [Apache MAx Cache module](/cloudlinuxos/shared-pro/#max-cache-documentation) . It serves pre-generated static HTML cache files produced by AccelerateWP or W3 Total Cache directly from disk, bypassing PHP on cache hits. The module shares the same `libmaxcache` core library as the Apache module for device detection, WebP support, cookie handling, and query-string normalization.

:::tip 
MAx Cache for NGINX is currently supported on cPanel control panels only. 

MAx Cache for NGINX works on CloudLinux OS Solo, Admin and Shared Pro. On other editions the module loads but serves nothing and logs a warning about an unsupported CloudLinux edition.
:::

### Installation

```
yum install accelerate-wp cloudlinux-site-optimization-module libmaxcache maxcache-nginx-configd
yum install ea-nginx-maxcache
```

This pulls in all required dependencies:

| Package                  | Description                                                     |
| ------------------------ | --------------------------------------------------------------- |
| `ea-nginx-maxcache`      | NGINX dynamic module (`.so` file) and module loader config      |
| `ea-nginx` | NGINX itself. The module is built for one `ea-nginx` version and requires that version, so `ea-nginx` is installed with it if the server does not have it, and an `ea-nginx` update needs the `ea-nginx-maxcache` build for the same version. |
| `libmaxcache`            | Shared C library for device detection, WebP, cookie/QS handling |
| `maxcache-nginx-configd` | Configuration daemon: parses `.htaccess`, writes shared memory  |

Verify the module is loaded:

```
nginx -T 2>&1 | grep maxcache
# Expected: load_module "/usr/lib64/nginx/modules/ngx_http_maxcache_module.so";
```

The `maxcache-nginx-configd` daemon is enabled automatically on package install:

```
systemctl status maxcache-nginx-configd
journalctl -u maxcache-nginx-configd -f
```

### Supported modes

#### Default: automatic via maxcache-nginx-configd daemon

In the default mode, the `maxcache-nginx-configd` daemon reads the MAx Cache directives that the caching plugin writes to the site's `.htaccess` and writes parsed per-domain configuration to shared memory (`/run/maxcache/maxcache_config`). The NGINX module reads this shared memory on each request. No manual NGINX configuration is needed per domain.

The daemon recognizes a block only when it opens with exactly `<IfModule maxcache_module>`, and directive names must be spelled as in this documentation. A block opened with `<IfModule mod_maxcache.c>` works on Apache but is ignored on NGINX.

The daemon keeps one configuration per domain. A WordPress site in a subdirectory of `public_html` that has no document root of its own is registered under the account's main domain. If a domain has several separate WordPress installations with MAx Cache enabled, NGINX serves only one of them from cache at a time.

No `http`-level directives are required: `maxcache_dynamic` is on by default and `maxcache_shm_path` defaults to the path the daemon uses. The `ea-nginx-maxcache` package only adds the `load_module` line.

#### ea-nginx reverse proxy (proxy\_pass)

NGINX sits in front of Apache. On a cache hit, the module serves the file directly and Apache is never contacted. On a miss, the request is proxied to Apache as usual.

#### ea-nginx standalone (fastcgi\_pass)

NGINX handles all traffic without Apache. PHP requests go to PHP-FPM via `fastcgi_pass`. On a cache hit, the module serves the file directly and PHP-FPM is never contacted.

#### Manual NGINX configuration

For domains not managed by a caching plugin, set `maxcache_dynamic off;` in the `http` block and set static directives (`maxcache on`, `maxcache_path`, exclusions, etc.) directly in `nginx.conf` or included config files. `maxcache_dynamic off` applies to the whole server, so daemon-managed domains then need static directives too.

While dynamic mode is on and the shared memory is available, a domain the daemon has no configuration for is not served from cache, and static directives for it are ignored. They are used only if the shared memory cannot be opened.

### Activation

Use the `cloudlinux-awp-admin` tool to enable MAx Cache:

```
# Enable for all compatible sites on the server
cloudlinux-awp-admin maxcache --enable --all

# Enable for a specific site
cloudlinux-awp-admin maxcache --enable --user {USERNAME} --domain {USERDOMAIN}
```

:::tip
The AccelerateWP plugin must be installed and up-to-date on the target WordPress sites. W3 Total Cache sites (2.11.0 or newer, Page Cache set to _Disk: Enhanced_) are not managed by this tool: enable MAx Cache from the plugin, see [Using MAx Cache with W3 Total Cache](/cloudlinuxos/shared-pro/#using-max-cache-with-w3-total-cache).
:::

### Known issues

#### mod\_ruid2 and NGINX standalone mode

:::warning 
When using NGINX in **standalone mode** (without Apache), `mod_ruid2` can cause permission issues. 
:::

`mod_ruid2` changes file ownership to match the site owner's UID/GID. Cache files may end up with restrictive permissions (e.g., `0700`) that the NGINX `nobody` user cannot read, resulting in cache misses.

**Symptoms:**

* NGINX always passes requests to the backend despite MaxCache being enabled.
* The module does not report this as an error. With the error log at `info` level, these requests log `maxcache: cache MISS` for the cache file although the file exists. Confirm the cause with the `sudo -u nobody test -r` check under Troubleshooting below.

**Resolution:**

1. Grant group read access to cache directories:

```
chmod -R g+rX /home/username/public_html/wp-content/cache/
```

2. Or use ACLs:

```
setfacl -R -m u:nobody:rX /home/username/public_html/wp-content/cache/
setfacl -R -d -m u:nobody:rX /home/username/public_html/wp-content/cache/
```

3. Or switch to **ea-nginx reverse proxy (proxy\_pass) mode** (recommended when `mod_ruid2` is active).

### Configuration directives

All directives below, except `maxcache_dynamic` and `maxcache_shm_path`, map directly to their [Apache MAx Cache counterparts](https://docs.cloudlinux.com/cloudlinuxos/shared-pro/#max-cache-documentation) . In most deployments with `maxcache_dynamic on` (the default), these are managed automatically by the daemon.

For directives set in NGINX configuration files, a list directive such as `maxcache_exclude_uri` at a lower level replaces the list of the parent level instead of adding to it, so repeat any exclusions you still need.

Regular expressions set in NGINX configuration files are case-insensitive. Patterns that the daemon reads from `.htaccess` (`MaxCacheExcludeURI`, `MaxCacheExcludeUA`, `MaxCacheExcludeCookie`) are case-sensitive on NGINX, unlike on Apache.

#### maxcache

Enables or disables the module for static configuration. It has no effect on a domain configured through the `maxcache-nginx-configd` daemon. To turn MAx Cache off for such a site, run `cloudlinux-awp-admin maxcache --disable --user {USERNAME} --domain {USERDOMAIN}` on an AccelerateWP site, or deactivate the MAx Cache extension in W3 Total Cache.

**Syntax:** `maxcache on | off;` **Default:** `off` **Context:** `http`, `server`, `location`

#### maxcache\_path

Cache file path template with variable substitution, relative to the document root (`root`). For example:

```
maxcache_path "/wp-content/cache/wp-rocket/{HTTP_HOST}{REQUEST_URI}/index{SSL_SUFFIX}.html{GZIP_SUFFIX}";
```

**Syntax:** `maxcache_path "<template>";` **Default:** none (required when `maxcache on`) **Context:** `http`, `server`, `location`

Supported template variables:

| Variable                  | Description                               | Example value       |
| ------------------------- | ----------------------------------------- | ------------------- |
| `{HTTP_HOST}`             | Request hostname                          | `example.com`       |
| `{REQUEST_URI}`           | Request URI path                          | `/blog/hello-world` |
| `{SSL_SUFFIX}`            | `-https` if HTTPS, empty otherwise        | `-https`            |
| `{MOBILE_SUFFIX}`         | `-mobile` for mobile devices, and for tablets when `tablet_as_mobile` is on | `-mobile`           |
| `{WEBP_SUFFIX}`           | WebP suffix. Set when the browser supports WebP and the page's cache directory has no `.no-webp` file. | `-webp`             |
| `{GZIP_SUFFIX}`           | `_gzip` if client accepts gzip            | `_gzip`             |
| `{QS_SUFFIX}`             | Normalized query string suffix            | `#lang=en`          |
| `{USER_SUFFIX}`           | Per-user cache suffix for logged-in users | `-admin-a1b2c3`     |
| `{USER_SHARED_SUFFIX}`    | Shared logged-in cache suffix             | `-loggedin-a1b2c3`  |
| `{DYNAMIC_COOKIE_SUFFIX}` | Dynamic cookie variant suffix             | `-fr-eur`           |
| `{SLASH_SUFFIX}`          | Emitted when the request URI ends in `/`; literal set by `maxcache_suffix_literals slash=`. Requires `ea-nginx-maxcache` 1.2.6 or newer. | per `slash=` or empty |
| `{ENC_SUFFIX}`            | Compression-encoding suffix (gzip and brotli); literals set by `maxcache_suffix_literals enc-gzip=` / `enc-br=`. Supersedes `{GZIP_SUFFIX}`. Requires `ea-nginx-maxcache` 1.2.6 or newer. | `_gzip` / `_br` or empty |

`{SLASH_SUFFIX}` and `{ENC_SUFFIX}` have no built-in value. A `maxcache_path` that uses `{SLASH_SUFFIX}` needs the `slash=` key of `maxcache_suffix_literals`, and one that uses `{ENC_SUFFIX}` needs `enc-gzip=` or `enc-br=`; otherwise NGINX refuses the configuration.

#### maxcache\_suffix\_literals

Sets the exact bytes the `{SLASH_SUFFIX}`, `{SSL_SUFFIX}` and `{ENC_SUFFIX}` placeholders emit, so the module reproduces a plugin's own cache-filename scheme byte for byte. Only the keys you pass take effect; the directive is all-or-nothing (one unknown token, or `slash=` with an empty value, rejects the whole line). Keys: `slash`, `ssl` (omitted = built-in `-https`), `enc-gzip`, `enc-br`. Requires `ea-nginx-maxcache` 1.2.6 or newer.

**Syntax:** `maxcache_suffix_literals slash=<lit> ssl=<lit> enc-gzip=<lit> enc-br=<lit>;` **Default:** `ssl=-https`, others unset **Context:** `http`, `server`, `location`

#### maxcache\_options

Behavior options for mobile and query-string handling.

**Syntax:** `maxcache_options [+|-]skip_mobile [+|-]tablet_as_mobile [+|-]export_vars [+|-]fold_qs_ignored_case;` **Default:** all disabled **Context:** `http`, `server`, `location`

| Option                 | Description                                                        |
| ---------------------- | ------------------------------------------------------------------ |
| `skip_mobile`          | Mobile devices bypass cache and receive dynamic content.           |
| `tablet_as_mobile`     | Tablets are treated as mobile devices.                             |
| `export_vars`          | Exports `$cl_device_type` and `$cl_supports_webp` NGINX variables. |
| `fold_qs_ignored_case` | Match `maxcache_qs_ignored_params` names case-insensitively (e.g. `FBCLID` folds onto `fbclid`). Off = byte-for-byte match. Requires `ea-nginx-maxcache` 1.2.6 or newer. |

#### maxcache\_exclude\_uri

Regex (case-insensitive) to exclude matching URIs from caching. The query string is not part of the match, so a pattern cannot exclude by query parameter.

**Syntax:** `maxcache_exclude_uri "<regex>";` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_exclude\_ua

Regex (case-insensitive) to exclude matching User-Agents from caching.

**Syntax:** `maxcache_exclude_ua "<regex>";` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_exclude\_cookie

Regex (case-insensitive) to exclude requests with matching cookies from caching.

**Syntax:** `maxcache_exclude_cookie "<regex>";` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_mandatory\_cookies

Cookies that must be present for the module to serve cached content.

**Syntax:** `maxcache_mandatory_cookies <cookie1> [cookie2] ...;` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_dynamic\_cookies

Cookies that create dynamic cache variants (e.g., for multi-currency or multi-language).

**Syntax:** `maxcache_dynamic_cookies <cookie1> [cookie2] ...;` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_qs\_allowed\_params

Query string parameters allowed in the cache key. Without this, a query string bypasses the cache unless all its parameters are listed in `maxcache_qs_ignored_params`, in which case the base page is served.

**Syntax:** `maxcache_qs_allowed_params <param1> [param2] ...;` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_qs\_ignored\_params

Query string parameters to strip from the cache key (typically tracking params).

**Syntax:** `maxcache_qs_ignored_params <param1> [param2] ...;` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_ignore\_headers

Request header/value pairs that bypass the cache. Format: `"Header-Name: value"`. Matching follows the rules of `MaxCacheIgnoreHeaders`.

**Syntax:** `maxcache_ignore_headers "<Header>: <value>";` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_logged\_hash

Secret hash for logged-in user cache keys. Must match AccelerateWP's `secret_cache_key` setting.

**Syntax:** `maxcache_logged_hash "<secret_key>";` **Default:** none **Context:** `http`, `server`, `location`

#### maxcache\_trust\_x\_forwarded\_proto

Honor the `X-Forwarded-Proto` request header when choosing the `-https` (`{SSL_SUFFIX}`) cache variant. Off by default: on a plain-HTTP listener the header is client-spoofable, so without a trusted upstream proxy that pins it, the module ignores it and falls back to the actual connection scheme. The NGINX counterpart of Apache's `MaxCacheTrustXForwardedProto`.

**Syntax:** `maxcache_trust_x_forwarded_proto on | off;` **Default:** `off` **Context:** `http`, `server`, `location`

#### maxcache\_trust\_cloudfront

Honor the `CloudFront-Is-Mobile-Viewer` / `CloudFront-Is-Tablet-Viewer` / `CloudFront-Is-Desktop-Viewer` headers for device classification. Off by default: without an upstream CloudFront tier pinning these headers they are client-spoofable and could poison the `-mobile` cache variant. Enable it only when CloudFront sits in front of the origin.

**Syntax:** `maxcache_trust_cloudfront on | off;` **Default:** `off` **Context:** `http`, `server`, `location`

#### maxcache\_dynamic

Enables dynamic per-domain configuration from the `maxcache-nginx-configd` daemon via shared memory.

**Syntax:** `maxcache_dynamic on | off;` **Default:** `on` **Context:** `http`

#### maxcache\_shm\_path

Path to the shared memory file for daemon-to-module configuration exchange.

**Syntax:** `maxcache_shm_path <path>;` **Default:** `/run/maxcache/maxcache_config` **Context:** `http`

Must match the `shm_path` setting in `/etc/maxcache/configd.conf`.

### Troubleshooting

**Module not loaded:**

```
nginx -T 2>&1 | grep maxcache
```

**Cache files missing or wrong permissions:**

```
# AccelerateWP (for W3 Total Cache, look under wp-content/cache/page_enhanced/example.com/)
ls -la /home/user/public_html/wp-content/cache/wp-rocket/example.com/
sudo -u nobody test -r /home/user/public_html/wp-content/cache/wp-rocket/example.com/index-https.html && echo "OK" || echo "Permission denied"
```

**Daemon not running:**

```
systemctl status maxcache-nginx-configd
journalctl -u maxcache-nginx-configd --since "1 hour ago"
ls -la /run/maxcache/maxcache_config
```

**Force rescan after migrations:**

```
systemctl reload maxcache-nginx-configd
```

**Check domain is registered in daemon:**

```
echo '{"action":"status"}' | socat - UNIX-CONNECT:/opt/cloudlinux/maxcache/notify.sock
```

The list shows the names the daemon has registered. cPanel `www.` aliases are not registered on their own, so `www.example.com` is normally not listed. With `ea-nginx-maxcache` 1.2.7 or newer, a request for `www.example.com` uses the entry of `example.com` unless `www.example.com` has its own entry. Older versions do not serve `www.example.com` from cache. The cache file path still uses the host name in the request.

**Debug logging:**

```
error_log /var/log/nginx/error.log debug;
```

Look for entries prefixed with `maxcache:`.


## Centralized Monitoring

### Description

<span class="notranslate">Centralized Monitoring</span> is a tool that allows hosting administrators to monitor load for all their servers and users.

<span class="notranslate">Centralized Monitoring</span> allows you to:

* View system metrics for all clients’ end servers
* View the LVE statistics per user for all clients’ end servers
* Enable AccelerateWP Free on all compatible servers

### Installation

:::tip Note
Make sure that `cm.cloudlinux.com` is available on your end server.
:::

1. Make sure you have a CloudLinux OS Shared Pro subscription.
2. Make sure you have installed the latest **lve-utils** package. You can install or update it with the following commands:
    * installation
    ```
    yum install lve-utils
    ```
    * update
    ```
    yum update lve-utils
    ```
3. Log in to the [https://cm.cloudlinux.com/](https://cm.cloudlinux.com/) using CLN credentials (if you are already logged in via CLN, authorization via CM is not necessary, it uses SSO).
4. Activate statistics collection on all your servers via the [Centralized Monitoring UI](https://cm.cloudlinux.com) or via the [CLN UI](https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring). Optionally, activate the [AccelerateWP Free](/cloudlinuxos/shared-pro/#acceleratewp-suite)* for all of your compatible servers.
    ![CLN C-Monitoring view: Centralized Monitoring and AccelerateWP cards with ACTIVATE buttons](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMInstallationProd.webp) Additionally, it is possible to activate the [AccelerateWP Premium](/cloudlinuxos/shared-pro/#acceleratewp-premium-suite)* for all compatible servers.
    ![CLN Select features modal: Premium Features and customer upgrade link, Cancel and Activate](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMInstallationPremium.webp)
5. Within couple minutes after the activation, statistics collection and sending to the central server, [AccelerateWP Free](/cloudlinuxos/shared-pro/#acceleratewp-suite)* and [AccelerateWP Premium](/cloudlinuxos/shared-pro/#acceleratewp-premium-suite) * will be set up automatically: all required packages and components will be installed. For new, just registered servers, actions can take up to 5 hours.
6. Make sure you have activated statistics collection (see paragraph 4) otherwise you will not be able to set up your servers. For instant set up of a registered server after statistics collection was enabled, run the following commands for all servers:
    ```
    rhn_check	
    /usr/share/cloudlinux/cl_plus/manage_clplus enable
    ```
    **Note**: If the `rhn_check` command is not found, run the following command:
    ```
    yum install rhn-check rhn-setup
    ```
   AccelerateWP Premium activation support was added in ```lve-utils-6.5.11-1```.
7. After 5 hours (or after the manual setup), check that statistics for all registered servers is collected via [https://cm.cloudlinux.com/#/servers](https://cm.cloudlinux.com/#/servers). And check that user statistics on the servers is collected via [https://cm.cloudlinux.com/#/users](https://cm.cloudlinux.com/#/users).
    :::tip Note
    User statistics will be available only for users that were loaded starting from connecting the server to the Centralized Monitoring.
    :::


\* AccelerateWP Free activation also automatically installs and configures 
[Autotracing](/cloudlinuxos/command-line_tools/#x-ray-autotracing) on server.


### Centralized Monitoring: mode without session expired

Users can monitor server’s or user’s load for a long time using the mode without session expired.

To turn on the mode without session expired, follow the next steps:

1. Log in to the [cln.cloudlinux.com](https://cln.cloudlinux.com/console/) via your account
2. Open the [cm.cloudlinux.com](https://cm.cloudlinux.com/#/servers) in a new browser tab/window (please, use the same browser as in step 1)
3. Use the toggle to turn on/off 10 min auto logout

    ![User menu dropdown: 10 min auto logout toggle off and Logout link](/images/cloudlinuxos/shared-pro/centralized-monitoring/AutoLogout.webp)

Your session in the [cln.cloudlinux.com](https://cln.cloudlinux.com/console/) will expire in 10 min. But your session in the [cm.cloudlinux.com](https://cm.cloudlinux.com/#/servers) will not expire while your browser tab remains open.


### Centralized Monitoring user interface


You can access <span class="notranslate">Centralized Monitoring</span> in your [CLN account](https://cln.cloudlinux.com/).
Click <span class="notranslate">C-Monitoring</span> in the left menu.

![Centralized Monitoring Servers tab in CLN: hostname search, Refresh, metrics table row](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMCLNAccount.webp)

#### Servers


This page contains the list of all clients’ end servers. The server appears in the list after finishing [Installation](./#installation-1). By default, there is a descending sort by Load Avg 15m.

![All Servers table: load avg, CPU %, memory used/total bars, IO read/write per hostname](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAllServers.webp)

The following values are available for each server:

* <span class="notranslate">**Load Avg 15m**</span> – average system load for the last 15 min
* <span class="notranslate">**CPU Usage**</span> – current CPU usage (the number of cores can be found in the hint)
* <span class="notranslate">**Memory Usage**</span> – used memory, the second value is the total memory
* <span class="notranslate">**IO read/write**</span> – current disk read bytes/disk written bytes per second

:::tip Note
Load Avg shows the 15-minute load average. The values are refreshed automatically every minute. Click _Refresh_ to update them immediately.
:::

* <span class="notranslate">**Idle state**</span> – there were no statistics for the server for the last minute. 
* <span class="notranslate">**N/A state**</span> – there were no statistics for the server for the last 30 days. This can happen if a new server was added but statistics sending was not configured.

There is no pagination on the <span class="notranslate">_All servers_</span> page and all columns can be sorted: Memory Usage by the percentage of used memory, IO by the sum of read and write, the other columns by their value. When sorting by Memory Usage, rows with 90% or more of memory used have a red background, and rows with 50% to less than 90% have a yellow background.
Use the search box to find a server by its hostname or server ID.

#### Servers details

To get the detailed statistics for the server via charts, click a desired server line in the table.
All charts are auto-refreshed and there is an ability to select the period for metrics data to be updated for the chart.

![Toolbar: Last 2 days range dropdown and 60s auto-refresh interval selector](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMUPdates.webp)

:::warning Note
We store the metrics data for one month only.
:::

#### Charts for server metrics

#### Visualization of the most popular server states

![Dashboard cards: uptime, RAM, cores, CPU IOwait; bars for CPU busy, RAM, root disk %](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMMostPopularStates.webp)

#### Disk space usage

![Disk Space Used Basic table: ext4 mounts with size, available, and used percent cells](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMDiskSpaceUsage.webp)

#### Open file descriptor/Context switches

![Line chart Open File Descriptor and context switches dual axis over hours](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMOpenFileDescriptorContextSwitches.webp)

#### System load 1m , 5m, 15m

![System Load chart: 1m, 5m, 15m lines with max/avg/current summary table](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMSystemLoad.webp)

#### CPU usage (total, system, user, iowait, steal)

![CPU Basic chart: Total, System, User lines with max/avg/current percentage table](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMSCPUUsag.webp)

#### Network traffic usage

![Network Traffic Basic chart: eth0 receive and transmit kbps over time](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMNetworkTrafficUsage.webp)

#### Disk space usage

![Disk Space Used Basic line chart for root and temp mountpoints across two days](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMDiskSpaceUsageBasics.webp)

#### Memory usage (total, used, available)

![Memory Basic chart: Total, Used, Available lines over two-day timeline](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMMemoryUsage.webp)

#### Time spent doing I/Os

![Time Spent Doing I/Os chart: vda IO time with tooltip and max/avg/current](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMTimeSpentDoingIO.webp)

#### Disk IOps Completed

![Disk IOps Completed chart: vda reads and writes with IOPS summary stats](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMDiskIOpsCompleted.webp)

#### Disk read/write data

![Disk R/W Data chart: vda read/write MB per second with max/avg/current table](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMDiskReadWriteData.webp)

#### Disk read/write time

![Disk R/W Time chart: large vda write latency spike; read near zero](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMDiskReadWriteTime.webp)

#### Apache connections (number)/Number of requests per minute/Max connections


:::warning Note
In the current version, we collect these metrics for the cPanel end servers only. We are planning to add other panels support soon.
:::

:::warning Note
In the current version, we collect these metrics only for Apache (NOT for LiteSpeed, Nginx, etc.). The charts will be empty for LiteSpeed, Nginx, etc..
:::

#### MySQL queries

![MySQL queries line chart with disclaimer if MySQL unused; Queries legend stats](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMMySQLQueries.webp)

MySQL queries collector gets number of queries executed on the server per minute. It takes data from the MySQL server variable "Questions". You may manually check variable value by executing query `SHOW GLOBAL STATUS LIKE 'Questions';`. For more information about MySQL server variables - please, see MySQL documentation.

#### The most loaded server users for the last minute

![Top 5 Users table: CPU, PMem, IOPS, IO bars, MySQL columns, orange Refresh](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMMostLoadedUsers.webp)

We calculate the user’s load by LVE statistics that we collect on the end server.
The idle state for the user means that the LVE statistics were not collected for the last minute for some reason.

In each cell there are current usage/limit values for the basic LVE limits:

* CPU Usage
* Entry Processes
* Physical Memory Usage
* IOPS
* IO Usage
* Number of Processes
* MySQL CPU
* MySQL IO

In the hint, there is a number of faults for each limit except MySQL CPU and MySQL IO. The values in the columns are underlined (it is red if load-to-limit ratio >=90%  and it is yellow if load-to-limit ratio >= 50%). In the Top 5 Users table, only the sort by the load-to-limit ratio is available.
By default, there is a descending sort by the CPU usage column.

When sorting by a column, the lines with the load-to-limit ratio >=90% for this column will have the red background color, and lines with the load-to-limit ratio >=50% for this column will have the yellow background color.

:::tip Note
The users with unlimited resources (∞) will be at the bottom of the table. 
:::

#### Users

This page contains all users for the all server of the client and their LVE statistics for the last minute. You can select the number of users on this page and search by user’s data.

The description of this page is the same as [*The most loaded server users for the last minute*](./#the-most-loaded-server-users-for-the-last-minute) of the top 5 loaded users.


![Users tab table: sort and filters; red rows for high CPU vs limit ratios](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMUsers.webp)

User’s metrics data can be sorted by the load-to-limit ratio and by the absolute value.

The absolute value is used to analyse the load produced by unlimited users.

The value of the load-to-limit ratio is convenient to use in the analysis of how many resources the users consume and whether they need to change the limits.

The values like this ![Usage text 500.2MB / ∞ for unlimited LVE limit with current consumption](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMvalue.webp) means that the resource is unlimited and 500.2 MB is the current usage of it.

Metrics data of _Idle users_ is not used in the sorting, so such users always will be at the end of the list.  The sorting can be done for only one metric.

#### Charts for Users metrics 

:::warning Note
We store the metrics data for one month only.
:::

On the user details page, the admin can find the charts for all LVE limits.

![Grid of user LVE charts: CPU, memory, IO, MySQL usage vs limits and faults](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMUsersCharts.webp)


### Alert Manager

Alert Manager allows you to create a server or user alert for selected metrics and email the triggered events.

#### Alert Manager page

![Alert Manager table: names, metrics, server/user counts, thresholds, email, type](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager1.webp)

The Alert Manager page contains a table with the following:

* **Alert name** - a unique alert name
* **Tracking metric** - a name of a server/user metric which will trigger the alert notification
* **# of servers** - number of servers on which the metric will be tracked
  * click ![Gray eye icon to expand server hostnames for an alert rule](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager2.webp) to view a list of servers host names
* **# of users** - number of users for which the metric will be tracked
  * click ![Gray eye icon to expand usernames covered by an alert rule](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager2.webp) to view a list of users names
* **Value** - a condition for the alert rule which will be applied to the tracking metrics
* **Email** - email to send the triggered events notifications
* **Type** - a type of the alert rule
* **# of triggered events** - the number of events from the time, when alert rule was created
  * ![Orange warning triangle for alert rows still firing](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager3.webp) the event is still firing
* **Time  of the last trigger** - the time of last triggered event, it is the time in your browser time zone
* **Actions** - click ![Gray pencil edit icon in alert Actions](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager4.webp) to edit and ![Gray trash delete icon in alert Actions](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager5.webp) to delete the alert rule

**Color Codes**

* **Red** color means that the event with the condition "more than" is still firing.
* **Green** color means that the event with the condition "less than" is still firing.

#### Creating an alert

To create a new alert, click the _Create alert_ button.

![Orange CREATE ALERT button with plus icon](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager7.webp)

Next, fill out the opened popup.

![Create alert modal: Server type, Apache connections metric, threshold errors, notify email](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager6.webp)

* **Name of alert** - a unique alert name
* **Alert type** - an admin can create a **user** or a **server** alert. [What is the difference between them?](./#difference-between-the-server-alert-and-the-user-alert)
* **Select user/server** - admin will see such dropdown depending on a [case of alert creating](./#cases-of-alert-creating)
* **Notify me** - the condition of the alert trigger
* **Duration** - how much time the condition should be actual to trigger the notification
* **Notify me on email** - the email to send notifications

#### Editing an alert

An admin can edit any field in the Alert except the Alert type.

#### Difference between the server alert and the user alert

The **server alert** is used to track the state of the  whole server, it does not track user state on the server.
The **server alert** tracks the next list of metrics:

1. Context switches
2. System load (1m)
3. System load (5m)
4. System load (15m)
5. CPU Basic (total)
6. CPU Basic (system)
7. CPU Basic (user)
8. CPU Basic (iowait)
9. CPU Basic (steal)
10. Network Traffic Basic (`eth0_receive`)
11. Network Traffic Basic (`eth0_transmit`)
12. Network Traffic Basic (`ethN_receive`)
13. Network Traffic Basic (`ethN_transmit`)
14. Disk Space Used Basic (`mountpoint: <0>`)
15. Disk Space Used Basic (`mountpoint: <1>`)
16. Disk Space Used Basic (`mountpoint: <N>`)
17. Memory available (%)
18. Memory used (%)
19. Memory available (MB)
20. Memory used (MB)
21. Time spent Doing I/Os
22. Disk IOps Writes Completed
23. Disk IOps Reads Completed
24. Disk Read Data
25. Disk Write Data
26. Disk Read Time
27. Disk Write Time
28. Apache connections
29. Number of requests per minute
30. MySQL queries
31. Hardware Temperature (`chip<0>`)
32. Hardware Temperature (`chip<N>`)
33. Open file descriptors

During creating a server alert an admin should select the type of metrics as the first step. The list of servers will be collected according to the availability of these metrics on the server.

For example, for now, we do not collect Apache metrics for non-cPanel servers, so you will get only cPanel servers as a list of servers for these metrics.

We're planning to implement support for other panels/web servers in the next releases.

:::tip Small limitation
We collect the server list according to having their statistics in our database (this behavior will be changed in the next releases).
:::

For example, if server state is N/A or idle more than 24 hours, it will not be visible in the list for the alert.

The **user alert** tracks the next list of LVE metrics:

1. CPU Usage (current usage)
2. CPU Usage (faults)
3. Entry Processes (current usage)
4. Entry Processes (faults)
5. Physical Memory Usage (current usage)
6. Physical Memory Usage (faults)
7. IOPS (current usage)
8. IOPS (faults)
9. IO Usage (current usage)
10. IO Usage (faults)
11. Number of Processes (current usage)
12. Number of Processes (faults)
13. MySQL CPU (current usage)
14. MySQL IO (current usage)

:::tip Small limitation
We collect the server list according to having their statistics in our database (this behavior will be changed in the next releases).
:::

For example, if the user state is N/A or idle more than 24 hours, it will not be visible in the list for the alert.

#### Cases of alert creating

* Creating a server alert for the selected metrics for one server
* Creating a server alert for the selected metrics for all servers (the default value)
  
In this two cases, you will not see the dropdown for selecting users because the metrics will track the server state. 

* Creating a user alert for one user, so admin can select a server and a user.
* Creating a user alert for all users on several servers/all servers (in this case admin can't select users - all users will be selected automatically)

#### What is the Firing state of the alert?

This is the state of an alert that has been active for longer than the configured threshold duration.


#### Alert notifications

![Email Alert report table: alert name, time, metric, firing target hostname](/images/cloudlinuxos/shared-pro/centralized-monitoring/CMAlertManager8.webp)

* **Alert name** - the link to the alert page
* **Firing target** - the link to the server details page



### FAQ

#### How can I disable collecting and sending statistics on a client’s server?

Run this command:

<div class="notranslate">

```
/usr/share/cloudlinux/cl_plus/manage_clplus disable
```
</div>


#### Where can I view all my servers load?

You can find all your servers load in your CM personal account here: [https://cm.cloudlinux.com/#/servers](https://cm.cloudlinux.com/#/servers) or in your CLN personal account here: [https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring](https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring).


#### Where can I view all my users load?

You can find all your users load in your CM personal account here: [https://cm.cloudlinux.com/#/users](https://cm.cloudlinux.com/#/users) or in your CLN personal account here: [https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring](https://cln.cloudlinux.com/console/cloudlinux/centralized-monitoring)


#### Where can I view a server load details for a period?

Click the desired server in the server list in the UI.

#### Where can I view a user load details for the period?

Click the desired user in the user list in the UI.

#### How long are statistics stored in the central database?

30 days.

#### How can I change the charts period on the details page?

Choose the desired period in the upper right corner or select it directly on the chart.

#### I don’t understand how to read the user load chart.

The user load chart contains three lines:

* limit
* current load
* count of faults
  
Limit and current load are drawing regarding the left vertical axis, the count of faults is drawing regarding the right vertical axis. You can focus on a particular line by clicking a required legend.


### Troubleshooting

#### I can't see a server statistics

1. Check that your server is registered by key or by IP license of the CloudLinux+ account, i.e., it should be seen in the list of servers in your CLN account here: [https://cln.cloudlinux.com/console/auth/login](https://cln.cloudlinux.com/console/auth/login)
2. Check that the following required packages are installed on the end server:
* <span class="notranslate">`cl-end-server-tools`</span> >= 1.0.7-1
* <span class="notranslate">`cl-node-exporter`</span> >= 1.1.0-2
* <span class="notranslate">`rhn-client-tools`</span>
    * CloudLinux OS 6 >= 1.1.15-3.el6.cloudlinux.26
    * CloudLinux OS 7 >= 2.0.2-31.el7.cloudlinux
    * CloudLinux OS 8 >= 2.8.16-14.module_el8.1.0+6074+9dc6073e.cloudlinux.2
* <span class="notranslate">`lve-stats`</span> >= 3.0.7-2
* <span class="notranslate">`lve-utils`</span> >= 4.2.21-2
* <span class="notranslate">`alt-python27-cllib`</span> >= 2.1.13-1
* `lvemanager` >= 6.2.10-1
3. Check that service collecting and sending statistics is running:

<div class="notranslate">

```
service cl_plus_sender status
```
</div>

Also check the service that provides server metrics to it:

<div class="notranslate">

```
service cl_node_exporter status
```
</div>

4. Check that log of the <span class="notranslate">_cl_plus_sender_</span> service doesn't contain errors:
   
<div class="notranslate">

```
/var/log/clplus_sender.log
```
</div>

#### Where can I view the events log on the client's server?

You can view the events log on the client's server here: 

<div class="notranslate">

```
/var/log/clplus_sender.log
```
</div>

#### Can I get monitoring metrics from LiteSpeed, Nginx or other (Not Apache) web server?

Starting from end-server-tools-1.0.7, it supports collecting and sending statistics from the Apache and LiteSpeed web servers.

LiteSpeed is supported on cPanel and DirectAdmin control panels.

Each minute the statistics collection daemon checks which web server is started. If LiteSpeed is started, the daemon will collect data from it, otherwise, it checks if Apache is started.

When the daemon detects that the server is changed, it writes the following line into the statistics collection daemon log `/var/log/clplus_sender.log`:

```
2020-10-09 17:25:31,462: (CL+_sender_daemon) [INFO] Apache/Litespeed collector: Using Apache
```
or

```
2020-10-09 18:13:03,897: (CL+_sender_daemon) [INFO] Apache/Litespeed collector: Using Litespeed
```

If the daemon can't detect either Apache or LiteSpeed, it writes to the log the following:

```
2020-10-09 17:33:38,399: (CL+_sender_daemon) [INFO] Apache/Litespeed collector: Apache or Litespeed stopped or absent, collector will not work
```

The statistics collection daemon reacts to the server changing automatically, no need to restart it.

:::warning Warning
Please note that the daemon checks the server type once in a minute, so the data sent on a minute of switching can be unreliable.
:::

#### Logging data sent to pushgateway to the statistics collection daemon log

Starting from `cl-end-server-tools` v.1.0.6-1, the statistics collection daemon allows to log data sent to pushgateway to its log `/var/log/clplus_sender.log`.

To start logging, run the following command: 

```
touch /var/lve/cmt_debug_logging
```

To stop logging, run the following command: 

```
rm -f /var/lve/cmt_debug_logging
```

You don't need to restart the daemon after starting/stopping logging. The presence of a control file is evaluated "on the fly".

:::warning Warning
Use this logging with caution because when it is enabled, the size of the daemon log `/var/log/clplus_sender.log` will increase each minute minimum on 3-4 KB. The actual increase size depends on the number of active users' processes on a server.
:::

### Known issues

* MySQL Governor statistics in some cases is collected incorrectly
* Sorting by MySQL Governor statistics ignores idle users
* Sorting from the search result set does not work
* Sorting by ratio for unlimited users works incorrectly

## X-Ray

### Description

:::warning Warning!
<span class="notranslate">X-Ray</span> is available out of the box for cPanel, Plesk, and DirectAdmin. For other control panels you should implement integration as described [here](/cloudlinuxos/control_panel_integration/#how-to-integrate-x-ray-and-acceleratewp-with-a-control-panel)
:::

<span class="notranslate">X-Ray</span> is a tool developed for website performance monitoring and performance issues detection.

<span class="notranslate">X-Ray</span> can gather and visualize information about top N slowest system functions, external requests, software modules and database queries of the client’s website.

### Known limitations
<span class="notranslate">X-Ray</span> is not compatible with Opcache JIT optimization.
Once <span class="notranslate">X-Ray</span> tracing task is running for the site the Opcache JIT optimization will be disabled until tracing task completed.

### Installation

:::tip Note
X-Ray Autotracing is installed and enabled by default on all new compatible servers.
:::

1. Make sure you have CloudLinux OS Shared Pro, CloudLinux OS Solo or CloudLinux OS Admin subscription (only non-reseller accounts apply)

2. Make sure you have installed **LVE Manager version 6.2 or later**. You can install or update it with the following commands:
   * installation

   <div class="notranslate">

    ```
    yum install lvemanager
    ```
    </div>

    * update
   
   <div class="notranslate">

    ```
    yum update lvemanager
    ```
    </div>
3. X-Ray will be activated on all your servers during 4 hours. You will see the X-Ray tab in the LVE Manager UI.

4. For instant activation, run the following command:

   <div class="notranslate">

    ```
    rhn_check
    ```
    </div>

    If the `rhn_check` command is not found, run the following command:

    <div class="notranslate">

    ```
    yum install rhn-check rhn-setup
    ```
    </div>

5. Then install the <span class="notranslate">`alt-php-xray`</span> package

    * Via user interface
        * Go to the <span class="notranslate">_X-Ray_</span> tab.
        * Click <span class="notranslate">_Install_</span> to start installation.

        ![LVE Manager X-Ray tab: not installed message and blue INSTALL button](/images/cloudlinuxos/shared-pro/x-ray/XRayUI.webp)

    * Via SSH by running the following command:
  
    <div class="notranslate">

    ```
    yum install lvemanager alt-php-xray
    ```
    </div>

    On CloudLinux Subsystem for Ubuntu:

    <div class="notranslate">

    ```
    apt-get install lvemanager alt-php-xray
    ```
    </div>

6. After installation, use the <span class="notranslate">_Start tracing_</span> button to create your first tracing task for a slow site.

![X-Ray header: Search for URL, Refresh, and green Start tracing button](/images/cloudlinuxos/shared-pro/x-ray/XRayStartTracing.webp)

### X-Ray serverwide mode

With X-Ray v0.6-11 we introduced global X-Ray mode which enables tracing extension for all PHP versions on the servers. This
mode allows your customers to [override PHP versions](https://cloudlinux.zendesk.com/hc/en-us/articles/115004537805-Different-PHP-versions-per-directories-using-mod-lsapi) 
in different folders and trace websites located in those folders.

In order to enable this mode, type the following command:
```
cloudlinux-xray-manager enable-serverwide-mode
```

In order to get back to default:
```
cloudlinux-xray-manager disable-serverwide-mode
```

Enable and disable commands do not stop or remove tracing tasks.

In this mode the X-Ray extension stays loaded for all PHP versions even when no tracing tasks are running. Because X-Ray is not compatible with Opcache JIT (see [Known limitations](#known-limitations)), JIT remains disabled for these PHP versions for as long as the mode is enabled.


### X-Ray phpinfo mode

With X-Ray v0.6-18 we introduced new X-Ray mode which gathers website php version using information from phpinfo. This
mode allows your customers to [override PHP versions](https://cloudlinux.zendesk.com/hc/en-us/articles/115004537805-Different-PHP-versions-per-directories-using-mod-lsapi)

:::warning
In order to use this mode, websites should be reachable through http or https.
:::

In order to enable this mode, type the following command:
```
touch /opt/cloudlinux/flags/enabled-flags.d/xray-per-domain-php-version-mode.flag
```

In order to get back to default:
```
rm -f /opt/cloudlinux/flags/enabled-flags.d/xray-per-domain-php-version-mode.flag
```

### How to manage X-Ray

X-Ray provides several options for monitoring domain requests speed: Manual Tracing task, X-Ray Autotracing and Continuous tracing.

* **Manual Tracing task** is a task that you can create for a specific URL to collect server requests. The task will end either after a specified number of requests to the URL or after a specified time (maximum after two days). It is not possible here to automatically email a report but it is possible to export the report in PDF and send to a user.

* **Autotracing task** is a task that will be created automatically at the end of each day for slow URLs that were found during that day by the [PHP Slow Site Analyzer](/cloudlinuxos/lve_manager/#website-monitoring-tool-and-slow-site-analyzer) (SSA).
On servers where it is not enabled yet, see [How to enable X-Ray Autotracing](#how-to-enable-x-ray-autotracing).

* **Continuous tracing** is a recurring job. Every day at midnight (server time) it starts a tracing task for all URLs of the specified domain, from any client IP, and emails a report for the previous day. In the report, requests are grouped by hour. A continuous task does not stop automatically, you need to stop it manually.

#### Tracing tasks tab

The *Tracing tasks* tab contains a list of all tracing tasks created both manually and automatically via continuous tasks.

![Tracing tasks table: Completed rows, Created by column, view/delete, Start tracing](/images/cloudlinuxos/shared-pro/x-ray/XRayTracingTaskCreated.webp)

The *Created by* column shows who created a task: *System administrator*, the name of the end-user, or *Automatically* for tasks created by a continuous task. Use the *Tasks type* filter to show all tasks, only *Automatically* created tasks or only *Manually* created tasks. Tasks created by X-Ray Autotracing are listed in the separate *Autotracing tasks* tab, where this column shows *Automatically (Autotracing)*.

#### Continuous tracing tab

:::warning Warning
To use Continuous task, update your LVE Manager and alt-PHP-X-Ray packages to versions lvemanager-6.2.9-1 and alt-php-xray-0.2-1 by running the following command:
```
yum update lvemanager alt-php-xray
```
::: 

The *Continuous tracing* tab contains a list of continuous tasks for which tracing tasks will be created automatically for a new day for a specific domain.

![Continuous tracing tab: Running status, domain, report email, Stop and Delete icons](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTasksList.webp)

### Managing tracing task

#### Creating a new tracing task

1. Go to the <span class="notranslate">_X-Ray_</span> tab
2. Click the <span class="notranslate">_Start tracing_</span> button to create a new task
3. In the opened popup specify a website URL to trace
4. Click the <span class="notranslate">_Run_</span> button
5. Tracing will run in the default mode. In the default mode <span class="notranslate">X-Ray</span> traces the first 20 requests for a specified URL

![Start tracing dialog: URL error, Record for Request 20, Cancel and Run](/images/cloudlinuxos/shared-pro/x-ray/XRayTracingTask.webp)

* <span class="notranslate">**URL**</span> should be a valid URL of the domain which exists on the current hosting server. The URL field supports wildcard matching. To learn more about wildcard matching, click _How to use special characters_.
* <span class="notranslate">**Advanced settings**</span> allow you to set an IP address and tracing options: by time or by number of queries.

    ![Start tracing dialog: Advanced on, URL and time period validation errors, Client IP *, Run](/images/cloudlinuxos/shared-pro/x-ray/XRayAdvanced.webp)

**Advanced settings**

* <span class="notranslate">**Client’s IP**</span>: it is an IPv4 address of a machine to trace. For example, if you have a production website that processes requests from different IP addresses and you do not want to add these requests to the tracing task. So, you can set a specific IP address and <span class="notranslate">X-Ray</span> will analyze requests only from this specific IP address. The default value `*` means all IP addresses.
* <span class="notranslate">**Time period**</span>: how much time <span class="notranslate">X-Ray</span> collects the requests (from 1 minute to 2 days)
* <span class="notranslate">**Requests**</span>: the amount of requests that <span class="notranslate">X-Ray</span> will collect (from 1 to 100)

After creating, the task appears in the list of tracing tasks.

![Tracing tasks compact table: Running with times left, view and stop actions](/images/cloudlinuxos/shared-pro/x-ray/XRayTrcingTaskList.webp)

#### Viewing tracing tasks list

![Tracing tasks table: filters, statuses Running Completed On Hold, pagination](/images/cloudlinuxos/shared-pro/x-ray/XRayTrcingTaskList1.webp)

Tasks with *System administrator* or an end-user name in the *Created by* column are simply tracing tasks.

#### Tracing status

A tracing task can have the following statuses:

* <span class="notranslate">**Running**</span> – tracing is in progress
* <span class="notranslate">**Stopped**</span> – tracing was stopped by the administrator or by the end-user who owns the task. A task limited by the number of requests is also stopped automatically if it has not collected all its requests within two days
* <span class="notranslate">**On hold**</span> – the same URL already exists in the lists. Task processing will not start automatically. Administrator should start it manually.
* <span class="notranslate">**Completed**</span> – period of time is finished or number of requests is reached.

#### Collected requests for tracing task

:::warning Warning!
Collected requests are available in the UI for 30 days.
:::

Click ![Eye icon to open collected requests for a tracing task](/images/cloudlinuxos/shared-pro/x-ray/XRayView.webp) to open a list of collected requests.

#### Tracing tasks

![Recorded sessions: summary counts and slow-request rows with duration tooltip](/images/cloudlinuxos/shared-pro/x-ray/XRayCollectedRequests.webp)

Requests that took one second or longer are highlighted. By default the list is sorted by duration, with the slowest of the listed requests at the top.

![Highlighted request row #1 with URL, IP, timestamp, green duration 12.295 sec](/images/cloudlinuxos/shared-pro/x-ray/XRaySlowestRequest.webp)

* <span class="notranslate">**Total**</span> displays how many requests were collected according to tasks requirements.
* <span class="notranslate">**Pending**</span> displays how many of collected requests are not visible in the table yet. It is not shown for tasks created automatically by a continuous task.
* <span class="notranslate">**Throttled**</span> displays the number of requests during the execution of which the LVE limits were exceeded. It is shown only if there are such requests.
* <span class="notranslate">**Slow**</span> displays the number of requests lasting one second or longer during which the LVE limits were not exceeded.

The *Requests* filter has the *Slow*, *Normal* and *Throttled* options (*Throttled* is available when the task has throttled requests). *Slow* is selected by default, so the table shows only slow requests until you change the filter. The selected filters are shown as tags that you can remove.

![Search bar and Requests menu with Slow checked; active blue Slow filter tag](/images/cloudlinuxos/shared-pro/x-ray/FilterIndicator.webp)

If slow requests were not detected during the tracing task, the following is displayed. Here, you can also view all requests.

![Recorded sessions: no slow requests state; Show all requests; throttled count](/images/cloudlinuxos/shared-pro/x-ray/RecordedSession.webp)


<span class="notranslate">X-Ray</span> collects the following data for each request:

* <span class="notranslate">**Top issues**</span> – the slowest items of a request
* <span class="notranslate">**Software modules/plugins**</span> by execution time (only for WordPress plugins)
* <span class="notranslate">**Database queries**</span> by execution time 
* <span class="notranslate">**External requests**</span> by execution time
* <span class="notranslate">**Other system functions**</span> by execution time 

#### Top issues

The <span class="notranslate">_Top issues_</span> section displays up to five of the slowest items of a request among those above the highlight thresholds below or finished with an error: <span class="notranslate">**Issue name**</span>, <span class="notranslate">**Type**</span> and <span class="notranslate">**Duration (%)**</span>. Click a row to go to this item in its table.

Rows in the tables below are highlighted when the *Duration (%)* of a plugin is 20% or more, an SQL query takes 0.3 seconds or longer, or the *Duration (%)* of an external request or a system function is 10% or more.

#### Software modules/plugins

![Top plugins by execution time: buddypress vs bbpress duration and percent columns](/images/cloudlinuxos/shared-pro/x-ray/XRaySoftwareModulesPlugins.webp)

The <span class="notranslate">_Software modules/plugins_</span> section displays the following data:

* <span class="notranslate">**Software type**</span> – a type a module/plugin. For now, <span class="notranslate">X-Ray</span> can analyze only WordPress software
* <span class="notranslate">**Software module**</span> – a name of the WordPress plugin
* <span class="notranslate">**Duration**</span> – plugin execution time
* <span class="notranslate">**Duration (%)**</span> – plugin execution time as a percentage of the total duration of the request

#### Database queries

![Top database queries table: SQL, file, module, calls, Duration (%) green text](/images/cloudlinuxos/shared-pro/x-ray/XRayDatabaseQueries.webp)

The <span class="notranslate">_Database queries_</span> section displays the following data:

* <span class="notranslate">**Query**</span> – the executed SQL-query. Queries longer than 4096 bytes are truncated
* <span class="notranslate">**File**</span> – the file and the line of the executed query and backtrace
* <span class="notranslate">**Software module**</span> – a WordPress plugin name from which the request was completed. If the request does not belong to any of the WordPress plugin, the name of the function that executed the given request is displayed
* <span class="notranslate">**Calls**</span> – the number of identical SQL queries
* <span class="notranslate">**Duration**</span> – execution time as a percentage of the total duration of a request and the function processing time (in brackets)
 
#### External requests

![External requests table: URL, file path, Duration (%) for wp-cron call](/images/cloudlinuxos/shared-pro/x-ray/XRayExternalRequests.webp)

The <span class="notranslate">_External requests_</span> section displays the following data:

* <span class="notranslate">**URL**</span> – the URL of the executed request
* <span class="notranslate">**File**</span> – the file and the line of the executed request and backtrace
* <span class="notranslate">**Duration**</span> – execution time as a percentage of the total duration of a request and the function processing time (in brackets)
 
#### Other system functions

![Other system functions table: PHP functions, files, green Duration (%) values](/images/cloudlinuxos/shared-pro/x-ray/XRaySystemFunctions.webp)

The <span class="notranslate">_Other system functions_</span> section displays the following data:

* <span class="notranslate">**Function**</span> – the executed function
* <span class="notranslate">**File**</span> – the file and the line of the executed request
* <span class="notranslate">**Duration**</span> – execution time as a percentage of the total duration of a request and the function processing time (in brackets)

#### Stopping tracing task

Click ![Square stop icon in tracing task actions column](/images/cloudlinuxos/shared-pro/x-ray/XRayStop.webp) to stop the tracing task.

![Task row Stopped Finished with asterisk IP and view play delete icons](/images/cloudlinuxos/shared-pro/x-ray/XRayStopped.webp)

The tracing task status will be changed to <span class="notranslate">**Stopped**</span>. Data will not be collected anymore but you can see already collected information or continue tracing later by clicking ![Play triangle icon to continue or start tracing from task row](/images/cloudlinuxos/shared-pro/x-ray/XRayStart.webp).

#### Deleting tracing task 

Click ![Trash can delete icon in tracing task row](/images/cloudlinuxos/shared-pro/x-ray/XRayDelete.webp) to delete the tracing task. The delete icon is not available for a running task. Stop the task first.

:::warning Warning!
When you have deleted a tracing task, all collected data will be unavailable.
:::

### Managing continuous tasks

#### Creating a new continuous task

1. Click the *Create continuous tracing*  button 

![Create continuous tracing button highlighted beside Start tracing on Tracing tasks tab](/images/cloudlinuxos/shared-pro/x-ray/XRayCreateContinuousTaskBtn.webp)

2. Specify the domain with its scheme and without a path or a trailing slash (for example, `http://example.com`) in the *Domain* field and email in the *Email for reports* field and click the *Create* button.

![Create continuous tracing modal: Domain and Email for reports, Create/Cancel](/images/cloudlinuxos/shared-pro/x-ray/XRayCreateContinuousTaskForm.webp)

3. You can see a new task in the *Continuous tracing* tab in the X-Ray UI. The first automatic tracing task starts at the next midnight, and the first report is emailed one day later. Only one continuous task can exist for a domain.

![Continuous tracing tab: multiple domains with Created, report emails, Stop/Delete](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTracingTab.webp)

4. If you stop a continuous tracing task, a new task for the next 24 hours will not be created. The task for the current day will be finished at midnight and the report will be emailed. To resume a stopped continuous tracing task, click ![Play triangle icon to continue or start tracing from task row](/images/cloudlinuxos/shared-pro/x-ray/XRayStart.webp) in the *Continuous tracing* tab.

5. If you delete a continuous tracing task, a new task will not be created and the task for the current day will be finished at midnight, but the report for that day will not be emailed. The task stays available in the *Tracing tasks* tab. To get the last report, stop the continuous task first and delete it after the report arrives.

#### Viewing continuous tasks list

You can find a list of continuous tracing tasks in the _Continuous tracing_ tab.

![WHM X-Ray Continuous tracing: domain row, Created, email, actions, pagination](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTracingTasksList.webp)

You can find automatically created tasks in the _Tracing tasks_ tab marked as _Automatically_ in the _Created by_ column.

![Tracing tasks: Created Automatically or Manually; Running and Completed rows](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTracingTasksListCreated.webp)

The [statuses for automatically created tasks](#tracing-status) are the same as for tracing task.

To view detailed info about an automatically created task, click ![Small eye icon to open hourly collected-requests drill-down](/images/cloudlinuxos/shared-pro/x-ray/XRayView1.webp). You will get requests grouped by hour.

![Collected requests by hour: Period, # requests, Duration, Average duration table](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTracingTasksListGrouped.webp)

Click to a group to open a list of the requests.

![Hour slice table: Request, URL, Client IP, Start time, Duration columns](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTracingTasksRequestsList.webp)

The following data is collected for each request:

* Software modules/plugins by execution time (only for WordPress plugins)
* Database queries by execution time
* External requests by execution time
* Other system functions by execution time

#### Stopping automatic tracing task

Stopping automatic tracing task (a part of continuous tracing task) affects only the automatic tracing task for the current day. A new task for the next day will be created at the end of the day.

To stop the continuous tracing task completely, see [Creating a new continuous task, paragraph 4](#creating-a-new-continuous-task).


#### Deleting automatic tracing task

Deleting automatic tracing task (a part of continuous tracing task) affects only the automatic tracing task for the current day. A new task for the next day will be created at the end of the day.

To delete the continuous tracing task completely, see [Creating a new continuous task, paragraph 5](#creating-a-new-continuous-task).


#### Continuous task daily report

1. Users get daily reports on their emails. An example of a report is shown below:

    ![Email: daily X-Ray continuous tracing report ready with vok.com link](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTaskDaylyReportExample.webp)

    The server sends the report itself shortly after midnight server time, using the local SMTP service or, if that fails, `/usr/sbin/sendmail`. If reports do not arrive, check the mail service on this server and `/var/log/alt-php-xray/manager.log`.

2. Click the link in the email to show the detailed report:

    ![Web report: hourly collected requests table for date with green first row](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTaskDaylyReportCollectedRequests.webp)

3. You can view requests grouped by hour:

    ![Recorded sessions for hour: three requests to vok.com/1.php with durations](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTaskDaylyReportByHourRequests.webp)

4. You can also view the detailed information about request:

    ![Request detail: Top issue phpinfo system function; Download as PDF button](/images/cloudlinuxos/shared-pro/x-ray/XRayContinuousTaskDaylyReportRequestDetails.webp)


### X-Ray Autotracing

X-Ray Autotracing automatically creates tracing tasks for slow URLs that were found during a day by the [PHP Slow Site Analyzer](/cloudlinuxos/lve_manager/#website-monitoring-tool-and-slow-site-analyzer) (SSA).

:::warning Warning
To use X-Ray Autotracing, update your alt-php-ssa and alt-php-xray packages to versions alt-php-ssa-0.2-1 and alt-php-xray-0.4-1 or higher by running the following command:
```
yum update alt-php-ssa alt-php-xray
```
:::

#### How to enable X-Ray Autotracing

To enable X-Ray Autotracing in the web interface, go to the *Autotracing tasks* tab of X-Ray, click *Enable Autotracing* and confirm. PHP Site Analyzer is required and is enabled automatically. If your kernel does not support throttling detection, a warning is shown instead of the button: update the kernel to use X-Ray Autotracing.

To enable X-Ray Autotracing via SSH, run the following commands:

```
/usr/sbin/cloudlinux-ssa-manager enable-ssa
/usr/sbin/cloudlinux-autotracing enable --all
```

Check [CLI documentation](/cloudlinuxos/command-line_tools/#x-ray-autotracing) for a description of the `/usr/sbin/cloudlinux-autotracing` CLI utility.

#### Requirements

* CloudLinux OS Shared Pro or CloudLinux OS Solo or CloudLinux OS Admin
* alt-php-ssa > 0.2-1 version
* alt-php-xray > 0.4-1 version
* Enabled PHP SSA on the server
* On servers with LVE (not applicable to CloudLinux OS Solo): `kmod-lve-2.0-23` (and later) for CloudLinux OS 8 or CloudLinux OS 7 hybrid, or `kernel-1.5-58` (and later) for CloudLinux OS 7 or CloudLinux OS 6 hybrid

#### Autotracing Interface

A new tab for Autotracing tasks was added to the X-Ray UI:


![Autotracing tasks tab: Running trace Created Automatically (Autotracing)](/images/cloudlinuxos/shared-pro/x-ray/XRayAutotracingtaskstab.webp)


#### Autotracing FAQ

Q: Why are the slow URLs in the Slow Site Analyzer report different from those on which the autotracing tasks were created?

A: Because the autotracing decision module uses rules and thresholds different from Slow Site Analyzer, which are configured by the CloudLinux team.

Q: Why were no autotracing tasks created for a site?

A: Besides being slow, a URL has to pass additional rules, which the CloudLinux team can adjust. By default only WordPress sites are considered. A URL is also skipped if the owner has the NGINX user cache enabled, its requests were throttled, it is extremely slow, or it was traced recently. The number of autotracing tasks per domain and per server is limited as well.

Q: How often autotracing tasks will be generated?

A: Once a day at the same time as a Slow Site Analyzer report.

### X-Ray Smart Advice

Smart advice is a new feature of X-Ray that is designed to find and propose solutions to fix performance issues and speed up the performance of sites.

:::tip Note
Smart Advice works on CloudLinux OS Shared Pro, CloudLinux OS Solo and CloudLinux OS Admin servers with cPanel, Plesk or DirectAdmin, and on other control panels with [X-Ray and AccelerateWP integration](/cloudlinuxos/control_panel_integration/#how-to-integrate-x-ray-and-acceleratewp-with-a-control-panel).

At the moment, Smart Advice is focused only on WordPress sites.
:::

:::warning Warning
To use X-Ray Smart Advice, update your alt-php-ssa and alt-php-xray packages to versions alt-php-ssa-0.2-3 and alt-php-xray-0.5-1 or higher by running the following command:
```
yum update alt-php-ssa alt-php-xray lve-utils lvemanager
```
:::

#### How to enable X-Ray Smart Advice

:::warning Attention!
If you'd like to try Smart Advice and AccelerateWP you should participate in the Beta tester program. To become a beta tester, please send your request at our Beta program page with the signup form [here](https://www.cloudlinux.com/wp-performance/). Once you submit the request, we will send you a confirmation email with program details and terms of use.
:::

#### Requirements

* CloudLinux OS Shared Pro or CloudLinux OS Solo or CloudLinux OS Admin
* alt-php-xray > 0.5-1 version
* lve-utils > 6.3.2-1 version
* lvemanager > 7.6.1-1 version
* cloudlinux-site-optimization-module > 0.1-1 version

We Recommend:

* Enable [X-Ray Autotracing](#x-ray-autotracing) on the server
* Use alt-php-ssa > 0.2-3 version

#### How X-Ray Smart Advice works

The main process of looking for advice is X-Ray tracing tasks. The best way for doing this is to enable X-Ray Autotracing. 
This will allow you to most effectively find Smart Advice for sites that have performance issues without your manual participation. 
You can find information on how to enable X-Ray Autotracing [here](#how-to-enable-x-ray-autotracing).
On the other hand, you can create tracing tasks manually or use continuous X-Ray but we suggest you use X-Ray Autotracing for this purpose.

:::tip Note
Advice will not be generated by old tracing tasks.
:::

While the tracing task is running, X-Ray will look for places where advice can be applied. New advice will be displayed on the *Smart Advice* tab. 

![Smart Advice: suggestion counts and table with Review Applied Outdated badges](/images/cloudlinuxos/shared-pro/x-ray/XRaySmartAdviceMainTab.webp)

After X-Ray finds advice, it appears with the *Review* status on the *Smart Advice* tab. The tab is read-only for the administrator: *Details* shows which URLs that advice would speed up. The end user accepts and installs advice in the AccelerateWP interface in the control panel or on the SmartAdvice settings page in WordPress admin. An administrator can apply it via SSH, see [Smart Advice CLI commands](#smart-advice-cli-commands).

Example of details:

![Advice dialog Review: Turn on Object Cache module with URL and Turn on caching](/images/cloudlinuxos/shared-pro/x-ray/XRaySmartAdviceDetails.webp)

After the advice is applied, its status changes to *Applied*.

If a long time has passed since the last time the advice was updated for a site, it will be moved to the *Outdated* status. 

:::tip Note
New X-Ray task may update *Outdated* advice if X-Ray finds performance issues that may be fixed by that advice. Then the status of advice becomes *Review*.
:::

If applying advice fails, the AccelerateWP interface shows the error details and a *Try again* button. You may fix the cause and try again or [contact our support team for help](https://cloudlinux.zendesk.com/hc/en-us).

Example when an error appears during advice applying:

![Smart Advice table: Quick action Error log and Try again on Review row](/images/cloudlinuxos/shared-pro/x-ray/XRaySmartAdviceError.webp)

**Email notifications.** When a WordPress site has performance advice in the *Review* status, the Smart Advice plugin emails the site's WordPress administrators and the email addresses of the control panel user. If several pieces of new advice arrive together, it emails about one of them at once and about the others on the following days, one a day. A later advice update can trigger another email on the same day. It also sends a reminder if advice stays in the *Review* status for more than 30 days. The *Don't show me this advice again* link in the email stops emails about that type of advice for that address on that site. To turn these emails on or off for the whole server, run `cloudlinux-awp-admin --api-version 1 set-options --smart-advice-notifications=<on/off>`, which covers both new-advice emails and reminders, or `cloudlinux-awp-admin --api-version 1 set-options --smart-advice-reminders=<on/off>`, which covers reminders only.

#### Smart Advice FAQ

Q: Why I can't see new advice on the *Smart Advice* tab?

A: For the generating of advice, it is necessary to run X-Ray tracing tasks, the best way to do it without manual interaction is to use X-Ray Autotracing. You can find more information on how to enable X-Ray Autotracing [here](#how-to-enable-x-ray-autotracing).

#### Smart Advice CLI commands

CLI commands for managing feature advices

- `cl-smart-advice` - for managing advices;

Starting from `alt-php-xray-0.5-25` Smart Advice CLI utilities provide CLI versioning which is defined via `--api-version` option. 

:::tip Note
It is highly recommended to specify CLI version explicitly via --api-version, otherwise CLI will rely on default settings, 
which cannot guarantee backward compatibility.
:::

```
cl-smart-advice --api-version <api_version> <command>
```

supported commands for `--api-version=1`:

- `list` - shows list of all advices;
- `apply` - applies specific advice;
- `rollback` - rollbacks specific advice;
- `details --advice_id=<id>` - shows details of specific advice;
- `status --advice_id=<id>` - shows current status and progress of specific advice;

##### Advices list

`--api-version=1`

```
cl-smart-advice --api-version=<api_version> list [ --extends ]
```

For each advice in the list the CLI command returns the following information:
* `metadata`, which includes information about `username`, `domain` and `website` for which the advice is issued
* `advice` information:
  * its identifier `id` (id, that should be used in apply and rollback commands)
  * its `type` (optimization feature identifier)
  * its `status` - current status: `review`, `applied`, `pending` (apply or rollback is in progress) or `outdated`
  * `module_name` - name of optimization feature
  * `is_premium` - if advice is for optimization feature from AccelerateWP Premium suite
  * `subscription` - info about optimization suite subscription (only if advice requires subscription)
  * `description` - human-readable description of advice; `detailed_description` - extended description, returned only with the `--extends` option of the `list` command
  * other internal informational fields
* `result` - result of command: it may have `success` or error details

Successful output example of `cl-smart-advice --api-version=1 list --extends`:

```
{
  "data": [
    {
      "created_at": "2023-04-11T07:33:48.191870+00:00",
      "updated_at": "2023-04-11T07:33:48.191870+00:00",
      "metadata": {
        "username": "user16",
        "domain": "user16.com",
        "website": "/wordpress"
      },
      "advice": {
        "id": 23484,
        "type": "OBJECT_CACHE",
        "status": "review",
        "description": "Turn on Object Caching",
        "is_premium": true,
        "module_name": "object_cache",
        "subscription": {
          "status": "no",
          "upgrade_url": null
        },
        "total_stages": 0,
        "completed_stages": 0,
        "detailed_description": "To improve site performance, enable the Object Caching We recommend applying the advice if you see it frequently for the most valuable URLs of your site."
      }
    },
    {
      "created_at": "2023-04-11T07:33:48.297784+00:00",
      "updated_at": "2023-04-11T08:51:42.362117+00:00",
      "metadata": {
        "username": "user16",
        "domain": "user16.com",
        "website": "/wordpress"
      },
      "advice": {
        "id": 23485,
        "type": "SITE_OPTIMIZATION",
        "status": "applied",
        "description": "Turn on AccelerateWP feature",
        "is_premium": false,
        "module_name": "accelerate_wp",
        "total_stages": 0,
        "completed_stages": 0,
        "detailed_description": "To improve site performance, enable the AccelerateWP optimization feature. We recommend applying the advice if you see it frequently for the most valuable URLs of your site."
      }
    }
  ],
  "result": "success",
  "timestamp": 1681203110
}
```

Failed output example of `cl-smart-advice --api-version=1 list`:
```
{"result": "Malformed API response"}
```

##### Apply advice

`--api-version=1`

```
cl-smart-advice --api-version=<api_version> apply --advice_id=<id_of_advice> [ --accept_license_terms ] [ --ignore-errors ] [ --async ]
```
`--accept_license_terms` - accept license terms on applying CDN type advice;
`--ignore-errors` - ignore WordPress site web-checks after enabling optimization features;
`--async` - run in a background process and return the current status, use `status` to follow progress;

`advice_id` from `cl-smart-advice --api-version=<api_version> list` output

Successful output example of `cl-smart-advice --api-version=1 apply --advice_id=12345`:
```
{
    "feature": {
        "enabled": true
    },
    "result": "success",
    "timestamp": 1690806590.0494235
}
```

* `feature`: status of optimization to be applied via advice
  * `enabled`: true or false value meaning feature is enabled or not
* `result`:  result of command: it may have `success` or error details

If the license terms were not accepted before and `--accept_license_terms` is not specified, the advice is not applied and the command returns `{"result": "LICENCE_TERMS_APPROVE_REQUIRED", "text": "..."}`.

Failed output example of `cl-smart-advice --api-version=1 apply --advice_id=12345`:
```
{"result": "Malformed API response"}
```

##### Rollback advice

`--api-version=1`

```
cl-smart-advice --api-version=<api_version> rollback --advice_id=<id_of_advice> [ --async ] [ --reason=<text> ]
```
`--async` - run in a background process and return the current status, use `status` to follow progress;
`--reason=<text>` - reason for rollback, only the first 200 characters are saved;

`advice_id` from `cl-smart-advice --api-version=<api_version> list` output

Successful output example of `cl-smart-advice --api-version=1 rollback --advice_id=12345`:
```
{
    "feature": {
        "enabled": false,
        "visible": true
    },
    "result": "success",
    "timestamp": 1690806844.9735684
}

```

* `feature`: status of optimization to be applied via advice
  * `enabled`: true or false value meaning feature is enabled or not
  * `visible`: true or false value meaning feature is visible or not
* `result`:  result of command: it may have `success` or error details

Failed output example of `cl-smart-advice --api-version=1 rollback --advice_id=12345`:
```
{"result": "Malformed API response"}
```

### Advanced performance analytics

By enabling this feature, X-Ray will add JavaScript profiling code to each WordPress site during the tracing process. This will allow X-Ray to provide highly detailed insights into each website’s performance (greatly enhancing the quality and accuracy of SmartAdvice). The performance metrics that will be collected include TTFB (Time To First Byte), Total Blocking Time, First Contentful Paint, and more. The profiling code does not collect any user or visitor data nor sensitive data of any kind. The sole purpose of this profiling code is to gather performance-related metrics to better optimize the website.

#### How to enable/disable via UI

You can manage the setting in several interfaces:  

**X-Ray settings:**

![WHM PHP X-Ray Settings: Advanced performance analytics checked; arrow from tab](/images/cloudlinuxos/shared-pro/x-ray/XRayAdvancedMetrics.ui.xray.webp)

**AccelerateWP settings:**  

![AccelerateWP YOUR PRODUCT OPTIONS: Advanced performance analytics only checked](/images/cloudlinuxos/shared-pro/x-ray/XRayAdvancedMetrics.ui.awp.webp)

#### How to enable/disable via CLI

```
cloudlinux-xray-manager advanced-metrics --enable
```  

```
cloudlinux-xray-manager advanced-metrics --disable
```

#### How it works

To start advanced performance monitoring, you can enable tracing tasks that involve adding a JavaScript snippet to the bottom of your WordPress page. This snippet facilitates performance monitoring and allows X-Ray to gather valuable insights.

Once tracing tasks are enabled, the JavaScript snippet will periodically send POST requests to our secure analytics service.

![DevTools Network Headers: POST web-vitals 200 OK to xray.cloudlinux.com](/images/cloudlinuxos/shared-pro/x-ray/XRayAdvancedMetrics.request.webp)

These requests capture anonymous data about page load time and resources.

![DevTools Payload: JSON web-vitals FCP and TTFB poor ratings](/images/cloudlinuxos/shared-pro/x-ray/XRayAdvancedMetrics.data.webp)


### End-user X-Ray plugin

:::warning Warning
To use the end-user X-Ray plugin, update your LVE Manager and X-Ray packages to the `lvemanager-6.3.9-1` (or later) and `alt-php-xray-0.3-1` (or later) by running the following command:
```
yum update lvemanager alt-php-xray
```
:::

#### How to enable/disable the end-user X-Ray plugin

You can hide or show the end-user X-Ray plugin icon by ticking or unticking the proper checkbox in the LVE Manager.

Go to _LVE Manager → Options Tab → User interface settings_.

![User interface settings: Hide X-Ray App unchecked; red arrow on checkbox](/images/cloudlinuxos/shared-pro/x-ray/HideXRayAppCheckbox.webp)

:::tip Note
The X-Ray plugin icon in the end-user interface is hidden when the checkbox is ticked.
:::

![cPanel SOFTWARE section: X-Ray App tile with red arrow](/images/cloudlinuxos/shared-pro/x-ray/XRayAppUIIcon.webp)

#### How to manage the end-user X-Ray plugin

The web interface of the end-user X-Ray plugin is almost the same as the X-Ray administrator interface.

![End-user PHP X-Ray Tracing tasks: Running row, Created, Start tracing button](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserUI.webp)

But there are some differences and they are described further.

* End-users can create tasks only for their domains from the drop-down list:
    ![Start tracing: Choose domain dropdown open; mask field error Please specify mask](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserUIStart.webp)
* To specify URL or wildcard, end-users should use the input field next to the domain:
    ![Start tracing: domain user1.com and wordpress/* mask highlighted; Run](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserUiSpecifyURL.webp)

You can read about all other basic interface elements and managing tracing tasks in the [Managing tracing task section](#managing-tracing-task).

:::tip Note
Tracing tasks created by an end-user will also be displayed in the administrator interface and administrators can manage the end-user's tasks the same way as they manage their own. At the same time, tasks created by the administrator or other end-users will not be displayed in the UI of the current user.
:::

#### End-user X-Ray plugin limitations

* The end-user X-Ray plugin does not support creating continuous tasks.
* The end-user has a limit of tracing tasks running at a time. Before starting the next task, the end-user should wait for the completion of the previous ones or forcefully stop the running ones. Otherwise, the user will get the next error:
    
    ![Red error banner: limit of running tasks is one already reached](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserUIError.webp)
    :::tip Note
    The current limit is one tracing task per user. 
    :::
* The administrator and the end-user can’t run the tracing task for the same Domain/URL at the same time. Once, the administrator started a specific tracing task, the end-user will not be able to duplicate it. And the same is true for the administrators – they will just see the running task for the specific domain and see the notification that they're trying to create a tracing task with a duplicated URL.
* If continuous tracing is enabled for the domain, the end-user will not be able to create a new task for this domain because the same rule works - it will be a duplicate of the existing tracing tasks. The next warning will appear:
    
    ![Orange warning banner: Task duplicated by URL with Show less link](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserUIWarning.webp)

    To solve this, the existing running tasks for the same Domain/URL should be stopped or completed. You can find more details about this in the [FAQ](#what-should-i-do-if-i-see-the-warning-task-is-duplicated-by-url).

* If a user's tracing task was created for a domain which is using the FPM handler there's an additional limitation.  To avoid  frequent reloads of the particular FPM service, **Start tracing** ,  **Stop tracing** or  **Continue tracing** action would be blocked in case if the latest reload of a corresponding FPM service was done less than 1 minute ago.  
If a user gets such an error message - it means that  1 reload  in  1 minute for a particular FPM service has been already done.  Just try performing the same operation once again in a while.

![Red error: X-Ray User service busy; try again in one minute](/images/cloudlinuxos/shared-pro/x-ray/XRayEndUserFPMerror.webp)
    
### X-Ray automated throttling detection

:::tip Note
**CPU throttling detection** is available since `alt-php-xray-0.3-2` and `lvemanager-xray-0.5-2`.

**IO/IOPS throttling detection** is available since `alt-php-xray-0.3-7` and `lvemanager-xray-0.7-1`.

- `kmod-lve-2.0-23` (and later) for CloudLinux OS 8 or CloudLinux OS 7 hybrid
- `kernel-1.5-58` (and later) for CloudLinux OS 7 or CloudLinux OS 6 hybrid

are also required to utilize the feature of **IO/IOPS throttling detection**.
:::

:::warning Warning
X-Ray automated throttling detection feature is not supported for CloudLinux OS 6
:::

The X-Ray automated throttling detection system checks if the account exceeds LVE limits by CPU or by IO/IOPS during the HTTP request execution. Requests with exceeded LVE limits are indicated in both X-Ray Administrator and X-Ray User plugins.

If CPU limiting was detected for a particular request, it is indicated in the X-Ray UI that the system itself has slowed down the request processing due to CPU throttling and this is apparently not a performance issue in the PHP code.

If limiting by IO and IOPS in total was detected for a particular request, it is indicated in the X-Ray UI in the same manner, except for the cause of slowing down the request -- IO throttling.

The case of both limiting for the request is also possible.

![Recorded sessions: throttled rows; tooltip CPU and IO LVE limits exceeded](/images/cloudlinuxos/shared-pro/x-ray/CPUIOLimiting.webp)

Requests with exceeded LVE limits are also marked in the request detailed view.

![Request detail: duration tooltip LVE limits; Top issues shell_exec table](/images/cloudlinuxos/shared-pro/x-ray/RequestDetails.webp)

Requests with exceeded LVE limits are marked in the PDF report as well.

![X-Ray monitoring report table: Duration notes CPU and IO LVE limits exceeded](/images/cloudlinuxos/shared-pro/x-ray/PDFReport.webp)


### X-Ray client

<span class="notranslate">X-Ray</span> client is a PHP extension named <span class="notranslate">`xray.so`</span>. It analyzes the processing time of the entire request and its parts and then sends the data to the <span class="notranslate">X-Ray</span> agent.

#### List of supported PHP versions

The list of currently supported PHP versions:

|                                                                                                                                                                                                                                                     |                                                                                                                                                                                                      |                                                                                                                                                                                                 |                                                                                                                                                                                                 |                                                                                                                                                          |
|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------|
| **ALT PHP**:                                                                                                                                                                                                                                        | **EA PHP**:                                                                                                                                                                                          | **Plesk PHP**                                                                                                                                                                                   | **DirectAdmin PHP**                                                                                                                                                                             | **Other panels PHP**                                                                                                                                     |
| <ul><li>alt-php54</li><li>alt-php55</li><li>alt-php56</li><li>alt-php70</li><li>alt-php71</li><li>alt-php72</li><li>alt-php73</li><li>alt-php74</li><li>alt-php80</li><li>alt-php81</li><li>alt-php82</li><li>alt-php83</li><li>alt-php84</li></ul> | <ul><li>ea-php54</li><li>ea-php55</li><li>ea-php56</li><li>ea-php70</li><li>ea-php71</li><li>ea-php72</li><li>ea-php73</li><li>ea-php74</li><li>ea-php80</li><li>ea-php81</li><li>ea-php82</li></ul> | <ul><li>php54</li><li>php55</li><li>php56</li><li>php70</li><li>php71</li><li>php72</li><li>php73</li><li>php74</li><li>php80</li><li>php81</li><li>php82</li><li>php83</li><li>php84</li></ul> | <ul><li>php54</li><li>php55</li><li>php56</li><li>php70</li><li>php71</li><li>php72</li><li>php73</li><li>php74</li><li>php80</li><li>php81</li><li>php82</li><li>php83</li><li>php84</li></ul> | <ul><li>54</li><li>55</li><li>56</li><li>70</li><li>71</li><li>72</li><li>73</li><li>74</li><li>80</li><li>81</li><li>82</li><li>83</li><li>84</li></ul> |

:::warning Warning!
<span class="notranslate">[php-zts](/cloudlinuxos/cloudlinux_os_components/#how-to-configure-alt-php72-zts-to-use-with-php-selector)</span> and [custom PHPs, rolled in selector](/cloudlinuxos/cloudlinux_os_components/#roll-your-own-php), are not supported
:::

### Functions that X-Ray client can hook

#### Database queries

* Functions from the [MySQL](https://www.php.net/manual/en/book.mysql.php) extension:
    * <span class="notranslate">`mysql_query`</span>
    * <span class="notranslate">`mysql_db_query`</span>
    * <span class="notranslate">`mysql_unbuffered_query`</span>
* Functions from the [MySQLi](https://www.php.net/manual/en/book.mysqli.php) extension:
    * <span class="notranslate">`mysqli_query`</span>
    * <span class="notranslate">`mysqli::query`</span>
    * <span class="notranslate">`mysqli_multi_query`</span>
    * <span class="notranslate">`mysqli::multi_query`</span>
    * <span class="notranslate">`mysqli_real_query`</span>
    * <span class="notranslate">`mysqli::real_query`</span>
* Functions from the [PDO](https://www.php.net/manual/en/book.pdo.php) extension:
    * <span class="notranslate">`PDO::exec`</span>
    * <span class="notranslate">`PDO::query`</span>
    * <span class="notranslate">`PDOStatement::execute`</span>

#### External requests

* Function [curl_exec](https://www.php.net/manual/en/function.curl-exec.php) (PHP versions lower than 8.2). On PHP 8.2 and later, external requests are not collected and the _External requests_ section is not shown. `curl_exec` is handled like any other PHP function: it appears in the _Other system functions_ section if it is among the slowest functions of the request.

#### System PHP functions

It may be any PHP system function which can be related to a PHP engine or other PHP extension, for example <span class="notranslate">`fopen()`</span> or <span class="notranslate">`json_encode()`</span>. A list of these functions can be found [here](https://www.php.net/manual/en/indexes.functions.php).

#### Configuration Options

<div class="notranslate">

#### xray.enabled

</div>

**Syntax**: <span class="notranslate">`xray.enabled=On/Off`</span>

**Default**: <span class="notranslate">On</span>

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: Enable or disable <span class="notranslate">X-Ray</span> extension from php.ini

-----

<div class="notranslate">

#### xray.database_queries

</div>

**Syntax**: <span class="notranslate">`xray.database_queries=[number]`</span>

**Default**: 20

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: The number of the slowest SQL queries which will be sent to the <span class="notranslate">X-Ray</span> agent. The min value is 1 and the max value is 100. If the value is out of this range, 10 will be used.

-----

<div class="notranslate">

#### xray.external_requests

</div>

**Syntax**: <span class="notranslate">`xray.external_requests=[number]`</span>

**Default**: 20

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: The number of the slowest external requests (the curl_exec function) which will be sent to the <span class="notranslate">X-Ray</span> agent. On PHP 8.2 and later this directive has no effect, because external requests are not collected. The min value is 1 and the max value is 100. If the value is out of this range, 10 will be used.

-----

<div class="notranslate">

#### xray.system_functions

</div>

**Syntax**: <span class="notranslate">`xray.system_functions=[number]`</span>

**Default**: 20

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: The number of the slowest system functions which will be sent to the <span class="notranslate">X-Ray</span> agent. 
The min value is 1 and the max value is 100. If the value is out of this range, 10 will be used.

-----

<div class="notranslate">

#### xray.backtrace_depth

</div>

**Syntax**: <span class="notranslate">`xray.backtrace_depth=[number]`</span>

**Default**: 10

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: The backtrace depth to the main() function which will be sent to the <span class="notranslate">X-Ray</span> agent. The min value is 1 and the max value is 20. If the value is out of this range, 10 will be used.

-----

<div class="notranslate">

#### xray.processor

</div>


**Syntax**: <span class="notranslate">`xray.processor=[processor_name]`</span>

**Default**: <span class="notranslate">xray</span>

**Changeable**:  <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: Tells the <span class="notranslate">X-Ray</span> client which processor to use. The new processors may be added in the future. The default processor is xray which means to send data to the <span class="notranslate">X-Ray</span> agent.

-----

<div class="notranslate">

#### xray.tasks

</div>

**Syntax**: <span class="notranslate">`;xray.tasks=[number]`</span> (a comment in <span class="notranslate">`xray.ini`</span>)

**Default**: <span class="notranslate">no value</span>

**Changeable**:  <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: The number of tracing tasks, kept in <span class="notranslate">`xray.ini`</span> by the <span class="notranslate">X-Ray</span> manager when creating and finishing a task. It is not allowed to edit manually, as <span class="notranslate">X-Ray</span> may stop working.

-----

<div class="notranslate">

#### xray.to_file

</div>

**Syntax**: <span class="notranslate">`xray.to_file=On/Off`</span>

**Default**: <span class="notranslate">Off</span>

**Changeable**:  <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: Only for debug purposes. Writes to a file data which is sent to the processor.

-----

<div class="notranslate">

#### xray.debug

</div>

**Syntax**: <span class="notranslate">`xray.debug=On/Off`</span>

**Default**: <span class="notranslate">Off</span>

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: Only for debug purposes. Enables debug output during request processing. In the On mode can slow down the domain.

-----

<div class="notranslate">

#### xray.debug_file

</div>

**Syntax**: <span class="notranslate">`xray.debug_file=[path_to_file]`</span>

**Default**: <span class="notranslate">`/tmp/xray-debug.log`</span>

**Changeable**: <span class="notranslate">PHP_INI_SYSTEM</span>

**Description**: Only for debug purposes. Specifies a file for logging debug information.


### X-Ray agent 


This is a service that receives data from the <span class="notranslate">X-Ray</span> client and sends it to the remote storage.

#### Managing X-Ray service

The <span class="notranslate">X-Ray</span> agent is managed by the <span class="notranslate">`service`</span> utility.

* To start the <span class="notranslate">X-Ray</span> agent, run the following command:

    <div class="notranslate">

    ```
    service xray-agent start
    ```
    </div>

* To stop the <span class="notranslate">X-Ray</span> agent, run the following command:

    <div class="notranslate">

    ```
    service xray-agent stop
    ```
    </div>

* To restart the <span class="notranslate">X-Ray</span> agent, run the following command:

    <div class="notranslate">

    ```
    service xray-agent restart
    ```
    </div>


### FAQ

#### Does X-Ray affect website performance?

<span class="notranslate">X-Ray</span> affects website performance. Our tests show 5-10 % overhead from a website loading time with <span class="notranslate">X-Ray</span> tracing enabled.
<span class="notranslate">X-Ray</span> allows you to find website performance issues and should not be enabled permanently. If your website is very slow, you can enable <span class="notranslate">X-Ray</span> to find the cause and then disable it.


#### My customers [override php versions](https://cloudlinux.zendesk.com/hc/en-us/articles/115004537805-Different-PHP-versions-per-directories-using-mod-lsapi) in different folders and X-Ray does not trace those websites, what should I do?

You should turn on the [X-Ray serverwide mode](#x-ray-serverwide-mode) or the [X-Ray phpinfo mode](#x-ray-phpinfo-mode).


#### What should I do if I see the warning "Task is duplicated by URL"?

This warning means that you already have a task to trace this URL in the list of your tracing tasks. If you see this warning, a new task can be created only with the <span class="notranslate">_On hold_</span> status and you will be able to run it only when the previous task with the same URL will be completed.

Note that the URL field supports wildcard matching and you can have a case when <span class="notranslate">X-Ray</span> is tracing the <span class="notranslate">`URL=domain.com/*`</span> and you are trying to create a new task with <span class="notranslate">`URL=domain.com/xray.php`</span>. In this case, you will see that warning because the `*` URLs array includes <span class="notranslate">`xray.php`</span>.

#### I started a tracing task and made requests to URL but did not see any results in the UI. What should I do?

1. <span class="notranslate">X-Ray</span> may not send data if a site uses a caching plugin, as the caching plugin is outputting HTML, thus there are no PHP scripts to examine. We encountered such issues with sites that use <span class="notranslate">LSCache</span> and <span class="notranslate">WP Super Cache</span> plugins. Check that your site does not use caching plugins. If so, disable it while tracing a site to get information from <span class="notranslate">X-Ray</span>. Moreover, it can also be because of caching on server side, for example NGINX Cache, or when using a CDN, because requests are processed from another host. In such cases, caching must also be disabled during tracing. On cPanel with ea-nginx, X-Ray handles NGINX caching itself: it is disabled for all domains of the domain owner while tracing is running and is restored afterwards.
2. If you set a client’s IP when creating the tracing task, check that your requests come to the server with this IP via phpinfo (since there may be NAT between your local machine and the server).
   
    ![phpinfo row: $_SERVER['REMOTE_ADDR'] value 10.106.1.145](/images/cloudlinuxos/shared-pro/x-ray/XRayPHPInfoRemoteAddr.webp)

3. Check that the requested address matches the URL of the task. Without a wildcard, only that exact path and query string are traced.

4. Check that <span class="notranslate">**xray**</span> extension is enabled for the domain. To do so, go to the <span class="notranslate">`phpinfo()`</span> page and make a request. In the phpinfo output try to find the following section:
   
    ![phpinfo xray directives table: xray.enabled On and related values](/images/cloudlinuxos/shared-pro/x-ray/XRayPHPInfo.webp)

If you cannot see that section, try to restart PHP processes for that user (the simplest way is to restart Apache) and check that you can see the <span class="notranslate">**xray**</span> extension.

5. If you can see the <span class="notranslate">**xray**</span> extension in the phpinfo, check that <span class="notranslate">X-Ray</span> agent service is running with the service xray-agent status command. If it is not running, start it with the <span class="notranslate">`service xray-agent start`</span> command.

6. If, after checking the previous items, the issue persists, [contact our support team](https://cloudlinux.zendesk.com/hc/en-us/requests/new).

#### What to do if X-Ray is not found in the phpinfo() page?

If you managed to create a tracing task, this means that the <span class="notranslate">`xray.ini`</span> file was created in a system. Therefore, there may be two reasons why it did not appear in the phpinfo page of the domain.

1. PHP process wasn't reloaded after adding the xray.ini. To solve this, you should restart the Apache or fpm service for the domain on which the tracing was started. At the moment, this is done automatically by the <span class="notranslate">X-Ray</span> manager after creating the task.
2. Your domain uses a PHP version different from the one which was detected by the <span class="notranslate">X-Ray</span> manager. To solve this, check the scan dir for additional ini files for your domain.

    ![phpinfo row: Scan this dir for additional .ini files /opt/alt/php70/link/conf](/images/cloudlinuxos/shared-pro/x-ray/XRayScanDir.webp)

    Then check the <span class="notranslate">`ini_location`</span> that was passed to the <span class="notranslate">X-Ray</span> manager by running the following command:

    <div class="notranslate">

    ```
    cat /var/log/alt-php-xray/manager.log | grep ini_location
    ```
    </div>

    Find your tracing task in the output and check that the <span class="notranslate">`xray.ini`</span> exists in this directory, also check that the `ini` path is the same in the phpinfo page output and in the <span class="notranslate">`ini_location`</span> directive for your tracing task. If they are the same, you should reload your PHP. If they are different that means that the <span class="notranslate">X-Ray</span> manager could not correctly determine the PHP version your domain uses. In this case, contact our support team at [https://cloudlinux.zendesk.com/hc/requests/new](https://cloudlinux.zendesk.com/hc/requests/new).


#### I use LiteSpeed, X-Ray is enabled and it is shown in the phpinfo() page but does not collect data when sending requests to a site. What to do?

Check for the <span class="notranslate">`CacheLookup on`</span> option in the `htaccess` file for your domain.
If the option is there, LiteSpeed processes requests bypassing the PHP X-Ray extension.
In this case, to get tracing information, you should remove the <span class="notranslate">`CacheLookup on`</span> option.

#### What is the proper format for the URL?

All of the examples below are correct:

* `http://domain.com`
* `http://domain.com/`
* `https://domain.com`
* `https://domain.com/`

You can use any of them with a prefix `www.` and it is also correct.

These formats apply to the URL of a tracing task. In the *Domain* field of a continuous tracing task, enter the domain without a path and without a trailing slash: `http://domain.com` or `https://domain.com`.

X-Ray compares the path of each request with the path in the URL, including the query string and letter case. `https://domain.com` and `https://domain.com/` trace only the home page, and `https://domain.com/page.php` does not match `/page.php?a=1`. To trace the whole site, use `https://domain.com/*`. The scheme is not compared. The domain is compared in any letter case and matches with or without the `www.` prefix, but only a lowercase `www.` is ignored: `WWW.domain.com` does not match a task for `domain.com`.

#### What packages are required for X-Ray?

Required packages:

* `lvemanager` >= 6.2.10-1
* `alt-php-xray` >= 0.2-1

## Link server to CLN account (available only for resellers and activated by demand)

**Why do we need a server linking to CLN?**  
One of the main CloudlinuxOS Shared Pro features is Centralized Monitoring. In case when a customer uses the license provided by the reseller the server registered with such license will be linked to the reseller's CLN account. As a result, customers cannot see the data in Centralized Monitoring. To allow a customer to see the data in such a case we implemented an ability to link the server to the customer's own CLN account.

**Who can use it?**  
Only customers who use CloudlinuxOS Shared Pro licenses provided by resellers can use this feature.
However, it's crucial to understand when linking is appropriate.

The primary users for this feature are customers of license-only resellers. If you acquired your license this way, you can link the server to your CLN account. By doing so, you acknowledge that it is your responsibility to only link servers that belong to the same owner.

:::warning Сonditions under which linking is not advisable!
Some partners use a single account to manage servers they own directly alongside servers they resell to various clients. To avoid mixing data and granting unintended access, these distinct groups of servers should not be linked to one end-customer account.
:::

:::tip Info
If you are a reseller and interested in this feature, please leave your request on [our feature portal](https://features.cloudlinux.com/).
:::

**How to link a server?** 
If your server is linkable you will see in the Cloudlinux Manager UI (Dashboard tab) the component with input field which allows linking the server to CLN.

![WHM CloudLinux Manager Dashboard: Link server to CLN token field and button](/images/cm-ui-component.webp)

To link the server, it is required to perform the following:

1. Create a CLN account if you do not have one [https://cln.cloudlinux.com/console/register/customer](https://cln.cloudlinux.com/console/register/customer).
2. Log into your CLN account and copy the linking token. If you click the “Get the token” button you will be redirected to [https://cln.cloudlinux.com/console/profile/details](https://cln.cloudlinux.com/console/profile/details) where can copy the token
3. Paste the token into the “Enter token” input and click the “Link server” button

After these steps you server will be linked. And you will see it in the Centralized Monitoring.

![CLN Shared Pro servers table: Linked filter and server row with Linked tag](/images/linked-server-centralized-monitoring.webp)

### CLI utility /usr/sbin/cl-link-to-cln 

We can also bind a server from the command line. To do this can be used `/usr/sbin/cl-link-to-cln` utility.

```
/usr/sbin/cl-link-to-cln --help  
Usage: cl-link-to-cln [options]
Options:
  -h, --help            show this help message and exit
  -t TOKEN, --linking-token=TOKEN
                        Token to link the server
  -s, --linking-status  Show if status linked or not
```

To link we have to:

1. Check if the server can be linked:
```
/usr/sbin/cl-link-to-cln --linking-status  
{
    "result": "success",
    "timestamp": 1698670480.3382068,
    "linked": false,
    "linkable": true
}
```

* **linked (boolean)** field define if server is already linked
* **linkable (boolean)** field define if server can be linked

2. Link the server with the command:
```
/usr/sbin/cl-link-to-cln --linking-token=TOKEN
```

Token you can find here [https://cln.cloudlinux.com/console/profile/details](https://cln.cloudlinux.com/console/profile/details).
