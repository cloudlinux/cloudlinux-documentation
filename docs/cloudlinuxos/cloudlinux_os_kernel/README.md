# CloudLinux OS kernel

This documentation describes specific features of the CloudLinux kernel.
Other than that, the kernel has the same features and innovations as any similar RHEL kernel.
More information about the actual kernel changes and releases can be obtained from our [changelog](https://changelog.cloudlinux.com/).

* [LTS kernel](./#lts-kernel)
* [Hybrid Kernels](./#hybrid-kernels)
* [SecureLinks and Link Traversal Protection](./#securelinks-and-link-traversal-protection)
* [File change API](./#file-change-api)
* [Tuned-profiles-cloudlinux](./#tuned-profiles-cloudlinux)
* [Kernel config variables](./#kernel-config-variables)
* [Virtualized /proc filesystem](./#virtualized-proc-filesystem)
* [Ptrace block](./#ptrace-block)
* [Xen XVDA](./#xen-xvda)
* [Umask behavior](./#umask-behavior)
* [IO limits latency](./#io-limits-latency)
* [Kernel defaults on CloudLinux OS 8 and CloudLinux OS 7 hybrid](./#kernel-defaults-on-cloudlinux-os-8-and-cloudlinux-os-7-hybrid)
* [Reading LVE usage](./#reading-lve-usage)
* [Flashcache](./#flashcache)
* [OOM killer for LVE processes](./#oom-killer-for-lve-processes)
* [File system quotas](./#file-system-quotas)
* [Enter LVE when using cPanel utilities](./#enter-lve-when-using-cpanel-utilities)
* [Proactive reporting kernel crash events with Sentry and Kernel Panic Receiver](./#proactive-reporting-kernel-crash-events-with-sentry-and-kernel-panic-receiver)

## LTS kernel

::: tip LTS kernel availability
LTS kernel is not yet available for CloudLinux OS 10.
:::

In CL9+ we don't have our own kernel. Instead, we use the AlmaLinux kernel, which gets regular upstream updates.

For stability purposes, we also offer the LTS (Long Term Support) kernel, which is older than AlmaLinux by upstream version, but has all security fixes / high-scored CVEs.

We recommend this kernel, as it minimizes changes while maintaining comprehensive CVE coverage.

Also, this kernel is available for CL8, serving as an alternative to the Hybrid kernel (CL9 LTS kernel + CL8 system).

### How To Install

:::warning Note
The LTS kernel is compatible with CL8 / CL9 systems.
:::

1. Install the LTS kernel main packages:

```
dnf install kernel-lts kmod-lve-lts
```
::: tip Note
Regular `kmod-lve` packages on CloudLinux OS 8 and 9 recommend the `kernel-lts-purge-all` package, so it can be installed automatically, even if you have never used the LTS kernel. It conflicts with the LTS kernel packages. If `rpm -q kernel-lts-purge-all` finds it, add `--allowerasing` to the command above.
:::

2. After that, you should reboot:

```
reboot
```
::: tip Note
Some systems might do additional SELinux relabeling and they will reboot one more time.
:::

3. After the reboot, replace all kernel packages with LTS versions
```
dnf install --allowerasing kernel-lts-install-all
```
This will:
- Install all matching -lts tools (e.g., perf-lts, bpftool-lts, etc.)
- Remove kernel-core to avoid accidental switch to it on updates
- Remove original kernel tools packages to avoid file conflicts

### Reverting to the Original Kernel Environment

Use this path to return from the LTS kernel to the generic kernel.

1. Install the original kernel core
```
dnf install --allowerasing kernel
```

2. After that, you should reboot:
```
reboot
```

3. Replace all LTS kernel packages with original versions
```
dnf install --allowerasing kernel-lts-purge-all
```
This will:
- Install original versions of tools (e.g., perf, bpftool, etc.)
- Remove all -lts packages (except kernel-lts-purge-all itself, it's ok to remove it later, but not required)

## Hybrid Kernels

::: tip Hybrid kernel availability
Hybrid kernels are only available for CloudLinux OS 7.
:::

Hybrid kernels allow you to take advantage of the benefits and features available in newer kernels without having to completely upgrade to another version of the operating system.
For example, for the CloudLinux 7 kernel, based on version 3.10, you can install a hybrid kernel (same as on CloudLinux 8), which is based on version 4.18.
This provides more kernel options, memory and overall optimization, as well as a positive impact on system performance.

<!----><a id="how-to-migrate-from-the-normal-to-hybrid-channel-cl6h"></a>
#### How to migrate from the normal kernel to hybrid one

::: tip Note
The system must have an active CloudLinux OS license
:::

:::warning Warning
If you use `yum-plugin-protectbase`, please make sure it is disabled before starting the normal-to-hybrid script.
:::

You should perform the following commands:

```
yum update
normal-to-hybrid
```
Then if the script execution is completed without errors - perform the server reboot.

::: tip Note
You can always migrate from the hybrid kernel to normal one with the following commands:
```
yum update
hybrid-to-normal
```
:::


## SecureLinks and Link Traversal Protection

::: tip Note
Link Traversal Protection is disabled by default for the CloudLinux OS.
:::

CloudLinux OS provides comprehensive protection against
symbolic link attacks popular in shared hosting environment.

The protection requires setting multiple kernel parameters to be enabled:

**SecureLinks:**
* [fs.enforce_symlinksifowner](./#fs-enforce-symlinksifowner)
* [fs.symlinkown_gid](./#fs-symlinkown-gid)

<!----><a id="link-traversal-protection"></a>
**Link Traversal Protection:**
* [fs.protected_symlinks_create](./#fs-protected-symlinks-create)
* [fs.process_symlinks_by_task](./#fs-process-symlinks-by-task)

Please refer to [this article](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/8/html/managing_monitoring_and_updating_the_kernel/configuring-kernel-parameters-at-runtime_managing-monitoring-and-updating-the-kernel#doc-wrapper) in order to know how to setup these parameters.

<!----><a id="symlink-owner-match-protection"></a>
#### **fs.enforce_symlinksifowner**

To protect against symlink attack where attacker tricks Apache web server to read some other user PHP config files, or other sensitive file, enable:

```
fs.enforce_symlinksifowner=1
```

Setting this parameter will deny any process running under gid _fs.symlinkown_gid_ to follow the symlink if owner of the link doesn’t match the owner of the target file.

Defaults:

```
fs.enforce_symlinksifowner = 1
fs.symlinkown_gid = 48
```

| | |
|-|-|
|<span class="notranslate"> _fs.enforce_symlinksifowner = 0_ </span> | do not check <span class="notranslate"> symlink </span> ownership|
|<span class="notranslate"> _fs.enforce_symlinksifowner = 1_ </span> | deny if <span class="notranslate"> symlink </span> ownership doesn’t match target, and process <span class="notranslate"> gid </span> matches <span class="notranslate">`fs.symlinkown_gid`</span>|
|<span class="notranslate"> _fs.enforce_symlinksifowner = 2_ </span> | deny if a process is in <span class="notranslate"> LVE </span> or <span class="notranslate"> symlink </span> ownership doesn’t match target, and process gid matches <span class="notranslate">`fs.symlinkown_gid`</span>|

When <span class="notranslate"> _fs.enforce_symlinksifowner_ </span> set to 1, processes with <span class="notranslate"> GID </span> 48 will not be able to follow <span class="notranslate"> symlinks </span> if they are owned by <span class="notranslate"> user1 </span> , but point to file owned <span class="notranslate"> user2 </span> .

##### **fs.symlinkown_gid**

On standard Apache installation, this webserver is usually running under GID 48.
On cPanel servers, Apache is running under user nobody, GID 99.

To change GID of processes that cannot follow symlink, edit the file _/etc/sysctl.conf_ , add the line:

```
fs.symlinkown_gid = XX
```

And execute:

```
sysctl -p
```

To disable symlink owner match protection feature, set  _fs.enforce_symlinksifowner = 0_ in _/etc/sysctl.conf_ , and execute:

```
sysctl -p
```

::: tip Note
_fs.symlinkown_gid_ parameter values for httpd service user and _fs.proc_super_gid_ for nagios service user is written to _/etc/sysctl.d/90-cloudlinux.conf_.
:::

#### **fs.protected_symlinks_create** <Badge type="info" text="cPanel"/>

:::warning Warning
When used outside CageFS (from cPanel tools for instance), <span class="notranslate">`fs.protected_symlinks_create`</span> isn't sufficient for symlink protection.
To fully protect symlink access in this case, use <span class="notranslate">`fs.process_symlinks_by_task=1`</span> in addition to <span class="notranslate">`fs.protected_symlinks_create=1`</span>.
:::

<span class="notranslate"> [CageFS](/cloudlinuxos/cloudlinux_os_components/#cagefs) </span> is extremely powerful at stopping most information disclosure attacks, where a hacker could read sensitive files like <span class="notranslate">_/etc/passwd_</span> .

Yet, <span class="notranslate"> CageFS </span> does not work in each and every situation. For example, on <span class="notranslate"> cPanel </span> servers, it is not enabled in <span class="notranslate"> WebDAV </span> server, <span class="notranslate"> cPanel </span> file manager and webmail, as well as some FTP servers don’t include proper change rooting.

This allows an attacker to create symlink or hardlink to a sensitive file like <span class="notranslate"> _/etc/passwd_ </span> and then use <span class="notranslate"> WebDAV </span> , filemanager, or webmail to read the content of that file.

You can prevent such attacks by preventing user from creating symlinks and hardlinks to files that they don’t own.

This is done by set following kernel options to 1:
<div class="notranslate">

```
fs.protected_symlinks_create = 1
fs.protected_hardlinks_create = 1
```
</div>

::: tip Note
On CloudLinux OS 7 hybrid, CloudLinux OS 8 and Ubuntu 22.04, the kernel lets only one of the LVE kernel module and another kernel tracer of the same kind, such as a BPF fentry or fexit program of a security agent, attach to the kernel function <span class="notranslate">`vfs_link`</span>. Since kmod-lve 2.1-89, when another tracer holds <span class="notranslate">`vfs_link`</span> as the module loads, the module loads without the hardlink protection instead of failing to load. The kernel log then says <span class="notranslate">`vfs_link is taken by another kernel tracer`</span>, <span class="notranslate">`fs.protected_hardlinks_create`</span> reads 0, and setting it to 1 fails with <span class="notranslate">`Device or resource busy`</span> while that tracer holds the function. Once the tracer no longer holds it, setting it to 1 turns the protection on.
:::

::: danger
We do not recommend to use protected_symlinks option for cPanel users as it might break some of the cPanel functionality.
Please read the known issues section before enabling this feature.
:::

* [Known issues with fs.protected_symlinks_create=1 on cPanel servers](./#known-issues-with-fs-protected-symlinks-create-1-on-cpanel-servers)

#### **fs.process_symlinks_by_task** <Badge type="info" text="cPanel"/>

::: tip Note
This option is available on CloudLinux 7 Hybrid, CloudLinux 8 or newer versions. Also please note that this feature is available for cPanel only.
:::

This parameter is needed to protect against symlink vulnerability where an attacker might get access to files out of the CageFS via cPanel tools: File Manager, WebDAV, Webmail, etc. When a symlink is accessed from cPanel tools (non-root user case) we check whether the current process UID matches the symlink target UID.

To enable the protection for CloudLinux OS, set the <span class="notranslate">`fs.process_symlinks_by_task`</span> parameter to 1:
<div class="notranslate">

```
fs.process_symlinks_by_task=1
```
</div>

To disable the protection for CloudLinux OS 7 hybrid, set the <span class="notranslate">`fs.process_symlinks_by_task`</span> parameter to 0:
<div class="notranslate">

```
fs.process_symlinks_by_task=0
```
</div>

#### Known issues with fs.protected_symlinks_create=1 on cPanel servers

Here are some examples of what may go wrong on cPanel servers. If <span class="notranslate">`fs.protected_symlinks_create=1`</span> is set on the server, it can cause the following issues:

* `rsync` is failed

If you use the `rsync` to copy/transfer files and they contain symlinks, you'll see the errors like these:

<div class="notranslate">

```
"rsync error: some files could not be transferred (code 23)" and the transfer will be failed.
```
</div>

 It affects `rsync` tasks as well as cPanel transfer tools.

* backup extracting may not work. Errors during the restoration:

<div class="notranslate">

```
Error extracting /home/domain/backups/home.tar.gz : /bin/tar: .cagefs/tmp/mysql.sock: Cannot create symlink to `/var/lib/mysql/mysql.sock'.
Permission denied. /bin/tar: .cagefs/tmp/.s.PGSQL.5432: Cannot create symlink to `/var/run/postgres/.s.PGSQL.5432': No such file or directory.
```
</div>

Any backup for accounts (including cPanel backup) cannot be extracted.

* On the CloudLinux OS 7 normal kernel, `dmesg` is flooded with the <span class="notranslate">`may_create_sym_link`</span> messages like:

<div class="notranslate">

```
may_create_sym_link: can't find ea-phpXX in cron
may_create_sym_link: can't find ea-phpXX in ea-php-cli
```
</div>

It's popping up each second and may increase the size of the <span class="notranslate">`/var/log/messages`</span> file.

#### **fs.process_symlinks_proc**

Setting this parameter will deny any process in LVE to resolve symlinks that is pointing to another mount namespace. This protection is crucial for CageFS.

Default is true.


## File change API

### General

**General description**

One of the main problems on a shared hosting system for file backup operations is to figure out which files have changed. Using <span class="notranslate"> INOTIFY </span> on a 1T drive with a large number of small files and directories guarantees slow startup times, and a lot of context switching between kernel and userspace - generating additional load. On the other hand scanning disk for newly modified files is very <span class="notranslate"> IO </span> intensive, and can kill the performance of the fastest disks.

**CloudLinux OS approach**

<span class="notranslate"> CloudLinux File Change API </span> is a kernel level technology with the user space interface that buffers lists of modified files in the kernel and then off-loads that list to user space daemon.

After that - any software (with enough permissions) can get a list of files that has been modified for the last 24 hours.

The software is very simple to use and produces the  list of modified files. As such we expect file backup software, including integrated cPanel backup system to integrate with this <span class="notranslate"> API </span> soon.

### Usage and integration

**Userland utilities**

<span class="notranslate">/usr/bin/cloudlinux-backup-helper </span> is a utility for getting the list of changed files.

It is supposed to be run by a super user only.

Command line parameters:
<div class="notranslate">

```
-t | --timestamp retrieve file names for files modified after specified timestamp
-u | --uid       retrieve file names for particular UID only
```
</div>
If no UID is specified, file names are retrieved for all users. If no timestamp specified, all database events are shown.

**Output format**
<div class="notranslate">

```
protocol version (1 right now), timestamp (in seconds) - up to which time data was collected
UID:absolute path to file changed
UID:absolute path to file changed
…
```
</div>

:::tip Note
The timestamp in output is needed so you can clearly identify from which timestamp to get list of changed files next.
:::

**_Examples:_**
<div class="notranslate">

```
[root@localhost ~]# cloudlinux-backup-helper -t 1495533489 -u <UID>
1,1495533925
1001:/home/user2/public_html/output.txt
1001:/home/user2/public_html/info.php
[root@localhost ~]# cloudlinux-backup-helper -t 1495533489
1,1495533925
1000:/home/user1/.bashrc
1001:/home/user2/public_html/output.txt
1001:/home/user2/public_html/info.php
1003:/home/user3/logs/data.log
```
</div>

**Getting changed files by end user**

<span class="notranslate">/usr/bin/cloudlinux-backup-helper-uid</span>  is a SUID wrapper for the  <span class="notranslate"> cloudlinux-backup-helper </span>  utility that enables an end user to get the list of files changed. It accepts timestamp argument only and retrieves data of the user who is running it only.

**_Examples:_**
<div class="notranslate">

```
[user@localhost ~]$ cloudlinux-backup-helper-uid
1,1495530576
1000:/home/user/.bash_history

[user@localhost ~]$ cloudlinux-backup-helper-uid -t 1495547922
1,1495548343
1000:/home/user/file1.txt
1000:/home/user/file2.txt
```
</div>
This command is available within CageFS.

### Installation and configuration


<span class="notranslate"> **cloudlinux-fchange-0.1-5** </span>

**Requirements**

<span class="notranslate"> CloudLinux OS 7</span>
Kernel Version: 3.10.0-427.36.1.lve1.4.47

**Installation and configuration**

To install <span class="notranslate"> cloudlinux-fchange </span> system run:

<div class="notranslate">

```
yum install cloudlinux-fchange --enablerepo=cloudlinux-updates-testing
```
</div>

Configuration file can be found in <span class="notranslate">/etc/sysconfig/cloudlinux-fchange </span>

Database containing list of modified files is located at <span class="notranslate">/var/lve/cloudlinux-fchange.db </span> by default.

**Starting and stopping**

After successful installation the event collecting daemon starts automatically, providing all <span class="notranslate"> kernel-exposed </span> data are in place.

To start daemon:

<div class="notranslate">

```
systemctl start cloudlinux-file-change-collector
```
</div>

To stop daemon:

<div class="notranslate">

```
systemctl stop cloudlinux-file-change-collector
```
</div>


To uninstall <span class="notranslate"> cloudlinux-fchange </span> run:
<div class="notranslate">

```
yum remove cloudlinux-fchange
```
</div>

### Configuration details


Configuration resides in <span class="notranslate">/etc/sysconfig/cloudlinux-fchange</span>. The following is the default configuration (see comments):
<div class="notranslate">

```
# sqlite database file path. If commented out a default value is used
#database_path=/var/lve/cloudlinux-fchange.db

# If uncommented paths starting with 'include' one are processed only
# Pay attention this parameter is a regular string, not a regex
# To include more than one item just specify several lines to include:
# include=/one
# include=/two

# If uncommented exclude paths which contain 'exclude'
# Pay attention this parameter is a regular string, not a regex
# To exclude more than one item just specify several lines to exclude:
# exclude=var
# exclude=tmp

# Daemon polling interval in seconds
polling_interval=5

# Time to keep entries in days. Does not clean if commented out or zero
time_to_keep=1

# User read-only mode minimal UID
# If file change collector stopped, all users with UID >= user_ro_mode_min_uid
# are restricted to write to their home directory. This prevents to miss
# a file change event.
# Value of -1 (default) allows to disable the feature
user_ro_mode_min_uid=-1

# Minimal UID of events to be processed.
# Events of users with UID less then specified are not handled.
# By default 500 (non-system users for redhat-based systems)
#minimal_event_uid=500

# SQLite shared lock prevents setting more restrictive locks. That is a
# process cannot write to a database table when a concurrent process reads
# from the table. As saving data to database is considered far more important
# than getting them (data could be reread a second later after all), database
# writer could try to terminate concurrent reading processes. Just set
# terminate rivals to 'yes' to turn this ability on.
# terminate_rivals=no

# Events to be handled. Currently the following types of events are processed:
# 1. file creation
# 2. file deletion
# 3. directory creation
# 4. directory deletion
# 5. file content/metadata modification
# 6. file/directory attributes/ownership modification
# 7. hardlink creation
# 8. symlink creation
# 9. file/directory moving/renaming
# By default all events are processed. Keep in mind that events for a filepath
# are cached, i.e if a file was deleted and then a file with the same absolute
# name is created, only the deletion event is triggerred. Changing file
# modification timestamp with command 'touch' will trigger modification event
# as if a file content is modified.
# Currently supported options are:
# file_created, file_modified, file_deleted, dir_created, dir_deleted,
# owner_changed, attrib_changed, moved, hardlink_created, symlink_created, all
# Options that don't have 'file' or 'dir' prefix, applied to both files and
# directories. To set more than one options, separate them with commas,
# e.g. event_types=file_created,file_deleted,file_modified. Unknown options are
# ignored.
#
# event_types=all
```
</div>

:::tip Note
Please keep in mind, that current implementation implies that one process is writing to a database and another is reading from it. As reading sets shared lock to a database table, the writing process cannot write to the table until the lock is released. That’s why passing a timestamp to cloudlinux-backup-helper matters: this way the number of records to be returned is substantially decreased, lowering the processing time and filtering out old records. Likewise, pay attention to narrowing the scope of events being recorded. Chances are that changing attributes, ownership, directory creation/deletion, symlink events are not relevant and there’s no need to keep them.
:::

### Low-level access

:::tip Note
Using this options is dangerous, and might cause problems with <span class="notranslate">CloudLinux File Change API.</span>
:::

The kernel exposes the functionality to /proc/sys/fs/datacycle/ folder.

The kernel interface (`/proc/sys/fs/datacycle/`) is available with the CloudLinux OS 7 normal kernel, the CloudLinux OS 7 hybrid kernel and the regular CloudLinux OS 8 kernel (4.18). It is not available on CloudLinux OS 9 and later or on Ubuntu.

1. <span class="notranslate"> **enable** </span> - enable/disable the functionality. Write 1 to this file to enable, 0 to disable. If disabled, no events are coming to events file.

2. <span class="notranslate"> **events** </span> - the modified files log itself. Events in the format <span class="notranslate">`<EVENT_ID>:<EVENT_TYPE_ID>:<USER_ID>:<FILE_PATH>`</span> are constantly appending to the end of the file if datacycle enabled. The same path can appear in several events: a file that is modified and later deleted produces both a modification event and a deletion event. Events that arrive while the buffer is full are not logged, so the events log requires regular flushing.

   `<EVENT_TYPE_ID>` values: 0 file created, 1 directory created, 2 directory deleted, 3 file deleted, 4 symlink created, 5 hardlink created, 6 renamed or moved, 11 attributes changed (on CloudLinux OS 8 and CloudLinux OS 7 hybrid, also content modified; on the CloudLinux OS 7 normal kernel, permissions changed), 12 file opened for writing was closed. The CloudLinux OS 7 normal kernel also uses 9 and 10 for a truncated file and 13 for a path that is too long. In `<FILE_PATH>`, a backslash is written as `\\` and a newline as `\n`. On file systems other than ext4, the path starts at the root of that file system and does not include its mount point.

3. <span class="notranslate"> **flush** </span> - a file for clearing events log. For flushing, the last <span class="notranslate"> event_id </span> from the events file is written to this file. Right after this, events log is truncated to that <span class="notranslate"> event_id </span> .

4. <span class="notranslate"> **user_ro_mode** </span> - forbidding users with UIDs equal or bigger that set in this file writing to their home directories. At the boot, the file has -1. When it’s written positive value, say 500, the system starts effectively preventing users from modifying their home dirs (on write attempt a user gets <span class="notranslate"> ‘read-only filesystem’ </span> error). This feature is designed to prevent users from updating their home dirs when events are not handled.

5. <span class="notranslate"> **entries_in_buffer** </span> - just counter of log entries of events file.

6. <span class="notranslate"> **min_event_uid** </span> - this file has minimal UID of events to be handled. Events from users with smaller UID are not handled. By default 500 (non-system users in redhat-based systems).

7. <span class="notranslate"> **max_events** </span> - maximum number of events kept in the buffer. New events are not recorded once this number is reached. The default is 500000 on the CloudLinux OS 7 normal kernel. On kmod-lve (CloudLinux OS 7 hybrid and CloudLinux OS 8 kernels) the default is 0, which sets no limit on the number of events; the size of the buffer is still limited.

## Tuned-profiles-cloudlinux

The <span class="notranslate"> **_tuned-profiles-cloudlinux_** </span> package brings a range of kernel under-the-hood tunings to address high LA, iowait issues what were detected earlier on particular users deploys. On CloudLinux OS 7 kernels with the OpenVZ <span class="notranslate">`/proc/vz/vestat`</span> interface, the `cloudlinux-default` and `cloudlinux-latency-performance` profiles also load OOM adjustments to prioritize the elimination of overrun PHP, <span class="notranslate"> lsphp, Phusion Passenger </span> workers processes over other processes (e.g. ssh, a cron job).

The following profiles are provided by CloudLinux OS:
<div class="notranslate">

```
# tuned-adm list | grep cloudlinux
- cloudlinux-default              - CloudLinux hosting profile (DEPRECATED)
- cloudlinux-default-base         - Base CloudLinux hosting profile
- cloudlinux-default-cgv1         - Optimized CloudLinux hosting Servers with cgroups v1
- cloudlinux-default-cgv2         - Optimized CloudLinux hosting Servers with cgroups v2
- cloudlinux-dummy                - Empty CloudLinux tuned profile
- cloudlinux-latency-performance  - CloudLinux latency-performance profile (DEPRECATED)
- cloudlinux-latency-performance-base  - Base CloudLinux latency-performance profile
- cloudlinux-latency-performance-cgv1  - Optimized CloudLinux hosting Servers with cgroups v1
- cloudlinux-latency-performance-cgv2  - Optimized CloudLinux hosting Servers with cgroups v2
- cloudlinux-vz                   - Empty CloudLinux tuned profile
```
</div>

CloudLinux OS 7 provides only `cloudlinux-default`, `cloudlinux-latency-performance`, `cloudlinux-dummy` and `cloudlinux-vz`. There, `cloudlinux-default` and `cloudlinux-latency-performance` are regular profiles and are not deprecated. Ubuntu 22 does not provide `cloudlinux-dummy` and `cloudlinux-vz`.

::: warning Profile structure
The recommended profile for most servers is **<span class="notranslate">cloudlinux-default-cgv1</span>** (**<span class="notranslate">cloudlinux-default-cgv2</span>** on CloudLinux OS 10, **<span class="notranslate">cloudlinux-default</span>** on CloudLinux OS 7). For latency-sensitive workloads, use **<span class="notranslate">cloudlinux-latency-performance-cgv1</span>** (**<span class="notranslate">cloudlinux-latency-performance-cgv2</span>** on CloudLinux OS 10, **<span class="notranslate">cloudlinux-latency-performance</span>** on CloudLinux OS 7).

The profiles are organized in a hierarchy:
- **<span class="notranslate">cloudlinux-default-base</span>** / **<span class="notranslate">cloudlinux-latency-performance-base</span>** — contain all generic tuning parameters (sysctl, CPU governor, disk scheduler, transparent HugePage). Not intended for direct use.
- **<span class="notranslate">cloudlinux-default-cgv1</span>** / **<span class="notranslate">cloudlinux-latency-performance-cgv1</span>** — include the base profile and add cgroups v1 boot parameters. **Recommended for most servers on CloudLinux OS 8, 9 and Ubuntu 22.**
- **<span class="notranslate">cloudlinux-default-cgv2</span>** / **<span class="notranslate">cloudlinux-latency-performance-cgv2</span>** — include the base profile and add cgroups v2 boot parameters. Supported starting from **kmod-lve 2.1-58** on **CloudLinux OS 8, 9, 10, and Ubuntu 22**. **Recommended on CloudLinux OS 10, where they are the default.**
- **<span class="notranslate">cloudlinux-default</span>** / **<span class="notranslate">cloudlinux-latency-performance</span>** — **deprecated** wrappers that internally include the <span class="notranslate">-cgv1</span> variants. They remain functional for backward compatibility (e.g. existing Ansible scripts), but new installations should use the <span class="notranslate">-cgv1</span> or <span class="notranslate">-cgv2</span> profiles directly.

When upgrading from older versions, the deprecated profiles are automatically switched to their <span class="notranslate">-cgv1</span> equivalents, or to their <span class="notranslate">-cgv2</span> equivalents on CloudLinux OS 10. A profile explicitly set to <span class="notranslate">-cgv1</span> or <span class="notranslate">-cgv2</span> is not changed.
:::

<span class="notranslate"> cloudlinux-dummy</span> and  <span class="notranslate"> cloudlinux-vz</span> are used for internal needs, or when  <span class="notranslate"> Virtuozzo/OpenVZ </span> or a CloudLinux container is detected, and actually do nothing.

<span class="notranslate"> cloudlinux-default-cgv1 </span> (<span class="notranslate">cloudlinux-default-cgv2</span> on CloudLinux OS 10, <span class="notranslate">cloudlinux-default</span> on CloudLinux OS 7), or on other systems the deprecated <span class="notranslate"> cloudlinux-default</span>, is the one to be used. It actually does the following:

1. Switches CPU power consumption mode to the maximum. CPU operates at maximum performance at the maximum clock rate:

<div class="notranslate">

```
governor=performance
energy_perf_bias=performance
min_perf_pct=100 (CloudLinux OS 7 hybrid, 8, 9, 10 and Ubuntu 22)
```
</div>

::: tip Note
If standard software CPU governors are used.
:::



 2. Applies the following kernel options.

On CloudLinux OS 7 (normal kernel):

<span class="notranslate">vm.force_scan_thresh=100</span> - Improves kernel memory clean-up in case of big number of running LVE.

<span class="notranslate">kernel.pid_max=4194303</span> - Raises the maximum process ID.

UBC parameters set the limits for the containers:

<span class="notranslate">  ubc.dirty_ratio=100 </span> - Defines maximum RAM percentage for dirty memory pages.
<span class="notranslate"> ubc.dirty_background_ratio=75</span> - Defines RAM percentage when to allow writing dirty pages on the disk.

On CloudLinux OS 7 hybrid, 8, 9, 10 and Ubuntu 22 (on top of the `throughput-performance` profile):

<div class="notranslate">

```
vm.dirty_ratio=40
vm.dirty_background_ratio=10
vm.swappiness=10
vm.zone_reclaim_mode=0
kernel.numa_balancing=1
net.ipv4.tcp_fastopen=3
```
</div>

CloudLinux OS 8, 9 and 10 also set `vm.oom_dump_tasks=0`. Ubuntu 22 also sets `vm.force_scan_thresh=100` and `kernel.pid_max=4194303`.

3. _[CloudLinux OS 7 normal kernel only]_ Detects used disk types and changes elevator to <span class="notranslate"> 'deadline' </span> for HDD and to <span class="notranslate"> 'noop' </span> for SSD in <span class="notranslate"> /sys/block/[blockname]/queue/scheduler </span> .

::: tip Note
<span class="notranslate">The script uses /sys/block/[blockname]/queue/rotational flag, some RAID controllers can not set it properly. For example, SSD used for RAID but rotational is set to 1 by RAID driver. As a workaround add the following to /etc/rc.d/rc.local to make it applied on boot:</span>
:::

<div class="notranslate">

```
echo "noop" > /sys/block/[blockname]/queue/scheduler
echo "0" > /sys/block/[blockname]/queue/rotational
```
</div>


Where <span class="notranslate"> _[blockname]_ </span> is used device name, like <span class="notranslate"> _sda/sdb_ </span> .

And make it executable:
<div class="notranslate">

```
chmod +x /etc/rc.d/rc.local
```
</div>

4. _[CloudLinux OS 7 normal kernel only]_ The profile sets <span class="notranslate"> I/O </span> scheduler. For the normal discs the <span class="notranslate"> Deadline Scheduler </span> is set to improve <span class="notranslate"> IO </span> performance and decrease <span class="notranslate"> IO </span> latency, for SSD - noop.
When configuring scheduler <span class="notranslate"> I/O </span> queue is changed and set to the value 1024 which improves overall <span class="notranslate"> I/O </span> subsystem performance by caching <span class="notranslate"> IO </span> requests in memory.

On CloudLinux OS 7 hybrid, 8, 9, 10 and Ubuntu 22, items 3 and 4 do not apply. Instead, the profile sets the `mq-deadline` I/O scheduler for `vd*` and `sd*` disks and `none` for `nvme*` disks. On Ubuntu 22 the profile also sets `readahead=0` for `nvme*` disks.

5. Disables transparent <span class="notranslate"> HugePage </span> .

6. _[CloudLinux OS 7 normal kernel only]_ Only on kernels that expose the OpenVZ interfaces <span class="notranslate">`/proc/vz/vestat`</span> and <span class="notranslate">`/proc/vz/oom_score_adj`</span>, and when `cloudlinux-default` or `cloudlinux-latency-performance` is selected instead of the `cloudlinux-vz` profile the package picks there, the profile loads the adjustment group file <span class="notranslate">`/etc/tuned-profiles-cloudlinux/oom-groups.conf`</span> for OOM-Killer to kill overrun php, lsphp and <span class="notranslate"> Phusion Passenger </span> workers first. On such kernels it skips the disk scheduler and transparent HugePage steps. In all other cases, including CloudLinux OS 8 and later, the profiles do not apply this file. This file is not provided on Ubuntu 22. To make the OOM-Killer prefer PHP processes started by mod_lsapi, use [lsapi_backend_oom_score_adj](/cloudlinuxos/cloudlinux_os_components/#lsapi-backend-oom-score-adj).

The <span class="notranslate">`cloudlinux-latency-performance`</span> profiles apply the same settings as the matching <span class="notranslate">`cloudlinux-default`</span> profiles and additionally:

- keep CPUs out of deep C-states (`force_latency=1`), which increases power consumption;
- on CloudLinux OS 7 (normal kernel), set `min_perf_pct=100`;
- on CloudLinux OS 7 hybrid, 8, 9, 10 and Ubuntu 22, enable network busy polling (`net.core.busy_read=50`, `net.core.busy_poll=50`), set `net.ipv4.tcp_window_scaling=1` and `net.ipv4.tcp_timestamps=1`, and set `sched_min_granularity_ns=10000000` and `sched_wakeup_granularity_ns=15000000`;
- on CloudLinux OS 7 hybrid, 8, 9 and 10, set read-ahead to 0 for `nvme*` disks (on Ubuntu 22 the default profile already does this).

To install:

<div class="notranslate">

```
yum install tuned-profiles-cloudlinux
```
</div>

On Ubuntu:

<div class="notranslate">

```
apt-get install tuned-profiles-cloudlinux
```
</div>

To start using a profile:

<div class="notranslate">

```
tuned-adm profile cloudlinux-default-cgv1
```
</div>

On CloudLinux OS 10, use `cloudlinux-default-cgv2`:

<div class="notranslate">

```
tuned-adm profile cloudlinux-default-cgv2
```
</div>

On CloudLinux OS 7, use `cloudlinux-default`:

<div class="notranslate">

```
tuned-adm profile cloudlinux-default
```
</div>

To stop using a profile:

<div class="notranslate">

```
tuned-adm off
```
</div>

::: warning
Each install or update of `tuned-profiles-cloudlinux` selects a CloudLinux profile again if no profile is active or if one of these stock profiles is active:

- `off`, `default`, `powersave`, `balanced`, `virtual-guest`: switched to `cloudlinux-default-cgv1` (`cloudlinux-default-cgv2` on CloudLinux OS 10, `cloudlinux-default` on CloudLinux OS 7)
- `latency-performance`, `throughput-performance`: switched to `cloudlinux-latency-performance-cgv1` (`cloudlinux-latency-performance-cgv2` on CloudLinux OS 10). On CloudLinux OS 7 hybrid, `throughput-performance` is switched to `cloudlinux-default`; the CloudLinux OS 7 normal kernel does not switch them.

Inside a container or on OpenVZ/Virtuozzo, `cloudlinux-vz` is selected instead (not on Ubuntu).

So `tuned-adm off` lasts only until the next package update. Other profiles, including your own, are not changed. To keep your settings, activate your own profile.
:::

### Crash dump configuration

On CloudLinux OS servers with more than 16 GB of RAM, each install or update of `tuned-profiles-cloudlinux` configures crash dumps:

- adds `crashkernel=auto` to `GRUB_CMDLINE_LINUX` in `/etc/default/grub` and regenerates the GRUB configuration. A `crashkernel` value set in megabytes is replaced with `auto`.
- on CloudLinux OS 8, 9 and 10, enables the `kdump` service. On CloudLinux OS 10, also adds `crashkernel=auto` to all installed kernels.

The new memory reservation takes effect after a reboot. This does not apply to Ubuntu.

### Switching between cgroup v1 and cgroup v2

CloudLinux OS supports **cgroup v2** on **CloudLinux OS 8, 9, 10, and Ubuntu 22** — CloudLinux OS 7 is not supported.

::: tip Note
**CloudLinux OS 10** uses **cgroup v2 by default**. On **CloudLinux OS 8, 9, and Ubuntu 22**, cgroup v1 is the default.
:::

The following package versions are required:

| Package | CL8 | CL9 | CL10 | Ubuntu 22 |
|---------|-----|-----|------|-----------|
| `kmod-lve` / `kmodlve-dkms` | 2.1-58+ | 2.1-58+ | 2.1-58+ | 2.1-58+ |
| `tuned-profiles-cloudlinux` | 0.2-14+ | 0.2-15+ | 0.3-6+ | 0.2-10+ |

To switch between cgroup versions, apply the appropriate tuned profile and reboot the server. Choose the profile that matches your current profile family (`cloudlinux-default` or `cloudlinux-latency-performance`).

**Enable cgroup v2 (default profile):**
<div class="notranslate">

```
tuned-adm profile cloudlinux-default-cgv2
reboot
```
</div>

**Enable cgroup v2 (latency-performance profile):**
<div class="notranslate">

```
tuned-adm profile cloudlinux-latency-performance-cgv2
reboot
```
</div>

**Revert to cgroup v1 (default profile):**
<div class="notranslate">

```
tuned-adm profile cloudlinux-default-cgv1
reboot
```
</div>

**Revert to cgroup v1 (latency-performance profile):**
<div class="notranslate">

```
tuned-adm profile cloudlinux-latency-performance-cgv1
reboot
```
</div>

To verify that the server has booted with cgroup v2, check the file system type of the cgroup mount after reboot:
<div class="notranslate">

```
stat -fc %T /sys/fs/cgroup
```
</div>

The output `cgroup2fs` confirms that the system is running with cgroup v2. With cgroup v1 the output is `tmpfs`.

To verify that the LVE module is loaded:
<div class="notranslate">

```
lsmod | grep '^kmodlve '
```
</div>

If the module is not loaded and `dmesg` shows `unsupported cgroups configuration`, the memory, cpu and pids controllers are not all on the same cgroup version.

With `kmod-lve` 2.1-78 or later, the LVE kernel module keeps its control groups in the `lve.slice` directory of each cgroup hierarchy it uses, for example `/sys/fs/cgroup/lve.slice/` on cgroup v2 and `/sys/fs/cgroup/memory/lve.slice/` on cgroup v1. Update any monitoring or scripts that read LVE control groups directly.

## Kernel config variables

Starting from **lvemanager 4.0-25.5**, **lve-utils 3.0-21.2**, and **cagefs-6.1-26**, CloudLinux OS utilities can read/write kernel config variables from a custom config /etc/sysctl.d/90-cloudlinux.conf (earlier, the parameters were read/written only from sysctl.conf ).

CloudLinux OS utilities get parameter by using `sysctl` system utility. So for now, even if a config variable is not set in the `sysctl.conf` and in the `/etc/sysctl.d` config files, this variable will be read by `sysctl` utility directly from `/proc/sys`.

If you changed some kernel variables in `/etc/sysctl.d/90-cloudlinux.conf` you need to apply these changes to the kernel parameter by running the command:

<div class="notranslate">

```
sysctl --system
```
</div>

After that, the variable can be read by the sysctl utility.

Starting from **cagefs-6.1-27**,  fs.proc_can_see_other_uid will be migrated (one time) from /etc/sysctl.conf into /etc/sysctl.d/90-cloudlinux.conf . If this variable is not set in either file, it will default to 0.
It is strongly advised against setting this variable in 90-cloudlinux.conf . Define it in /etc/sysctl.conf or in some other config file with an index number greater than 90-cloudlinux.conf , e.g. `/etc/sysctl.d/95-custom.conf`.

Starting from **lve-utils-3.0-23.7**  fs.proc_super_gid and fs.symlinkown_gid will be migrated (one time) from /etc/sysctl.conf into /etc/sysctl.d/90-cloudlinux.conf .

For **lve-utils** versions from 3.0-21.2 to 3.0-23.7 the migration was performed the same way, but during every package install/update.
Variables setting guidelines are the same as for CageFS (see above).

The CL kernel with the lve module restricts an access to all files in /proc/net/* except the ones in the following whitelist:
```
tcp, tcp6, udp, udp6, assocs, raw, raw6, unix, dev
```
If you want to restrict an access even to those that are in the whitelist you should set `kernel.proc_disable_net = 1` (by default it’s disabled).

## Virtualized /proc filesystem

You can prevent user from seeing processes of other users (via ps/top command) as well as special files in /proc file system by setting fs.proc_can_see_other_uid sysctl.

To do that, edit /etc/sysctl.conf
<div class="notranslate">

```
fs.proc_can_see_other_uid=0
fs.proc_super_gid=600
```
</div>
And do:
<div class="notranslate">

```
# sysctl -p
```
</div>
fs.proc_can_see_other_uid=0

If fs.proc_can_see_other_uid is set to 0, users will not be able to see special files. If it is set to 1 - user will see other processes IDs in /proc filesystem.

fs.proc_super_gid=XX

The fs.proc_super_gid sets group ID which will see system files in /proc, add any users to that group so they will see all files in /proc. Usually needed by some monitoring users like nagios or zabbix. The [cldetect utility](/cloudlinuxos/command-line_tools/#cldetect) can add the Nagios user automatically; add other monitoring users to this group manually.

#### Automatic configuration of a group in the fs.proc_super_gid

Starting from **lve-utils v.4.2.0-1**, when installing (not updating) the `lve-utils` package it automatically creates the `clsupergid` group and registers this group in the `fs.proc_super_gid` (if this group was not created before).
If a group was created in the `fs.proc_super_gid` earlier all stays the same.


Virtualized /proc filesystem in CloudLinux OS 8/CloudLinux OS 7 hybrid will display all files to unprivileged users. But unprivileged users will have access only to the following files (as well as directories for PIDs for the user):
<div class="notranslate">

```
/proc/cpuinfo
/proc/version
/proc/stat
/proc/uptime
/proc/loadavg
/proc/filesystems
/proc/stat
/proc/cmdline
/proc/meminfo
/proc/mounts
/proc/net/tcp
/proc/net/tcp6
/proc/net/udp
/proc/net/udp6
/proc/net/assocs
/proc/net/raw
/proc/net/raw6
/proc/net/unix
/proc/net/dev
```
</div>

:::tip Note
Starting from lve-utils 3.0-21.2, fs.proc_super_gid parameter in da_add_admin utility is written to /etc/sysctl.d/90-cloudlinux.conf.
:::

### Remounting procfs with "hidepid" option

In **lve-utils-2.1-3.2** and later `/proc` can be remounted with `hidepid=2` option to enable additional protection for procfs. This remount is performed in lve_namespaces service.
This option is in sync with `fs.proc_can_see_other_uid` kernel parameter described above.
When `/etc/sysctl.conf` does not contain `fs.proc_can_see_other_uid` setting, the protection is off (procfs is remounted with `hidepid=0` option). In this case `fs.proc_super_gid` setting is ignored. Users are able to see full `/proc` including processes of other users on a server. This is a default behavior.

If `/etc/sysctl.conf` contains `fs.proc_can_see_other_uid=1` setting, then `/proc` will be remounted with `hidepid=0` option (disable `hidepid` protection for all users).
If `/etc/sysctl.conf` contains `fs.proc_can_see_other_uid=0` setting, then `/proc` will be remounted with `hidepid=2` option (enable `hidepid` protection for all users).
If `/etc/sysctl.conf` contains `fs.proc_can_see_other_uid=0` and `fs.proc_super_gid=$GID` settings, then `/proc` will be remounted with `hidepid=2, gid=$GID` options (enable `hidepid` for all users except users in group with gid $GID).

To apply `/etc/sysctl.conf` changes, you should execute
<div class="notranslate">

```
service lve_namespaces restart
```
</div>
 Or
<div class="notranslate">

```
/usr/share/cloudlinux/remount_proc.py
```
</div>

So, admin can prevent users from seeing processes of other users via `fs.proc_can_see_other_uid` and `fs.proc_super_gid` settings in `/etc/sysctl.conf`, like earlier.

Also, you can override this by specifying desired options for `/proc` in `/etc/fstab`.

To disable hidepid, add to `/etc/fstab` the following:
<div class="notranslate">

```
proc /proc proc defaults,hidepid=0,gid=0 0 0
```
</div>
Or you can specify desired hidepid and gid values explicitly:
<div class="notranslate">

```
proc /proc proc defaults,hidepid=2,gid=clsupergid 0 0
```
</div>
 You should execute
<div class="notranslate">

```
mount -o remount /proc
```
</div>

to apply `/etc/fstab` changes.
Nevertheless, we recommend to manage procfs mount options via `/etc/sysctl.conf` as described above for backward compatibility.

::: tip Note
Starting from lve-utils 3.0-21.2, lve_namespaces service can read parameters from the /etc/sysctl.d/90-cloudlinux.conf.
:::

::: tip Note
Even if fs.proc_can_see_other_uid and fs.proc_super_gid parameters are not set in config files but specified in /proc/sys, then when restarting lve_namespaces service the parameters from /proc/sys will be used. So, /proc will be remounted according to these parameters.
:::

### Remounting procfs on CloudLinux OS 8

On CloudLinux OS 8, starting from the kernel version `4.18.0-193.28.1.lve1.el8.x86_64` remounting is controlled by the kernel.

As before, admins are able to change the settings `fs.proc_can_see_other_uid` and `fs.proc_super_gid` in the `/etc/sysctl.d/90-cloudlinux.conf` or `/etc/sysctl.conf`.

To apply changes, execute the following command:

```
sysctl --system
```

It is no longer needed to manually run the `/usr/share/cloudlinux/remount_proc.py` to remount `/proc`.

::: tip Note
On Cloudlinux OS 8, changing the `/etc/fstab` file for setting `/proc` remounting with the `hidepid=` option **will not cause any effect** as remounting is totally controlled by the kernel and depends on the `fs.proc_can_see_other_uid` option.
:::

## Ptrace block

:::tip
Since CL7 kernel it’s recommended to use the native sysctl parameter `kernel.yama.ptrace_scope`. For details refer to the [official documentation](https://docs.kernel.org/admin-guide/LSM/Yama.html#ptrace-scope).
:::

Starting with kernel 3.10.0-427.18.s2.lve1.4.21 ( <span class="notranslate"> CloudLinux OS </span> 7) we re-implemented <span class="notranslate"> ptrace block </span> to protect against <span class="notranslate"> ptrace </span> family of vulnerabilities. It prevents end user from using any <span class="notranslate"> ptrace </span> related functionality, including such commands as <span class="notranslate"> strace, lsof </span> or <span class="notranslate"> gdb </span> .

By default, <span class="notranslate"> CloudLinux OS </span> doesn't prevent <span class="notranslate"> ptrace </span> functionality.

Defaults:
<div class="notranslate">

```
kernel.user_ptrace = 1
kernel.user_ptrace_self = 1
```
</div>

The option <span class="notranslate"> kernel.user_ptrace </span> disables <span class="notranslate"> PTRACE_ATTACH </span> functionality, option <span class="notranslate"> kernel.user_ptrace_self </span> disables <span class="notranslate"> PTRACE_TRACEME </span> .

To disable all <span class="notranslate"> ptrace </span> functionality change both <span class="notranslate"> sysctl </span> options to 0, add this section to <span class="notranslate"> /etc/sysctl.conf </span> :
<div class="notranslate">

```
## CL. Disable ptrace for users
kernel.user_ptrace = 0
kernel.user_ptrace_self = 0
##
```
</div>

Apply changes with:
<div class="notranslate">

```
$ sysctl -p
```
</div>

Different software could need different access to <span class="notranslate"> ptrace </span> , you may need to change only one option to 0 to make them working. In this case, there will be only partial <span class="notranslate"> ptrace </span> protection.

::: danger
ptrace protection is known to break PSA service for Plesk 11
:::

## Xen XVDA

2.6.32 kernels have different mode of naming <span class="notranslate"> Xen XVDA </span> drives.

By adding <span class="notranslate"> xen_blkfront.sda_is_xvda=0 </span> to kernel boot line in <span class="notranslate"> grub.conf </span> you will make sure no naming translation is done, and the drives will be identified as <span class="notranslate"> xvde </span> .

By default, this option is set to 1 in the kernel, and drives are detected as <span class="notranslate"> xvda </span> .
This is needed only for the CloudLinux OS 6 kernel. The CloudLinux OS 7, CloudLinux OS 7 hybrid and CloudLinux OS 8 kernels do not have this option.

## Umask behavior

:::tip Note
All kernels with the LVE kernel module
:::

Starting from the kernel module **lve-kmod-2.0-10**, the behavior of umask is changed.

Now, when entering LVE task's original umask value is preserved, instead of using LVE's umask value.
This behavior applies to all kernels with the LVE kernel module.

## IO limits latency

**[lve1.2.29+]**

When customer reaches <span class="notranslate"> IO Limit, the processes that are waiting for  <span class="notranslate"> IO will be placed to sleep to make sure they don't go over the limit. That could make some processes sleep for a very long time. </span> </span>
By defining <span class="notranslate"> IO latency, you can make sure that no process sleeps due to  <span class="notranslate"> IO limit for more then X milliseconds. By doing so, you will also let customers to burst through the limits, and use up more than they were limited too in some instances. </span> </span>

With the `kmodlve` module, the latency is set to 5000 milliseconds (5 seconds) by default, so a single wait caused by the IO limit lasts no longer than that. The value of the parameter is in milliseconds.

_For CloudLinux OS 7, 8, 9, 10 and Ubuntu 22 (kmodlve 2.1-2 and later):_

To set <span class="notranslate"> IO </span> Limits latency to 10 seconds:
<div class="notranslate">

```
echo 10000 > /sys/module/kmodlve/parameters/latency
```
</div>
To disable latency:
<div class="notranslate">

```
echo 2000000000 > /sys/module/kmodlve/parameters/latency
```
</div>

It is possible to set, for example, 1000 as a permanent value. To do so, create a file <span class="notranslate">/etc/modprobe.d/kmodlve.conf </span> with the following content:
<span class="notranslate">`options kmodlve latency=1000` </span>


_For <span class="notranslate"> CloudLinux OS </span> 5 (OBSOLETE):_

To enable <span class="notranslate"> IO </span> Limits latency and set it to 10 seconds:
<div class="notranslate">

```
echo 10000 > /sys/module/iolimits/**parameters/latency
```
</div>
To disable latency:
<div class="notranslate">

```
echo 2000000000 > /sys/module/iolimits/**parameters/latency
```
</div>


## Kernel defaults on CloudLinux OS 8 and CloudLinux OS 7 hybrid

The regular 4.18 CloudLinux kernel on these systems has two defaults that differ from a similar RHEL kernel.

**Writeback throttling.** Starting from kernel 4.18.0-553.16.1.lve.1, writeback throttling (WBT) is disabled by default, so `/sys/block/<device>/queue/wbt_lat_usec` shows `0` on disk devices. To enable throttling for a device, write the target latency in microseconds to that file. Writing `-1` resets it to the kernel default, which is `0` (disabled) unless the kernel was booted with `wbt_latency_old`. To use the standard defaults (2 ms for non-rotational and 75 ms for rotational storage), add `wbt_latency_old` to the kernel boot line.

**ipset.** Starting from kernel 4.18.0-553.117.1.lve.1, a hash-type set created without the `hashsize` option uses a hash size of 16384 instead of the usual 1024. Older kernels use 1024.


## Reading LVE usage

CloudLinux OS kernel provides real time usage data in the `/proc/lve/list` file.

All the statistics can be read from that file in real time. You can detect the version of the format by reading the first line of the file. Current LVE kernel modules write version 10, older ones write an earlier version, such as 8, 6 or 4:

10:LVE... for version 10
6:LVE... for version 6
4:LVE... for version 4

The order of the columns differs between versions, so read the columns by the names in the first line. In version 10, the columns are:

<div class="notranslate">

```
10:LVE lCPU lCPUW nCPU lEP lNPROC lMEM lMEMPHY lIO lIOPS lNETO lNETI EP CPU MEM IO fMEM fEP MEMPHY fMEMPHY NPROC fNPROC IOPS NETO NETI
```
</div>

In version 10, the LVE column has the form `<reseller LVE ID>,<LVE ID>`. The reseller LVE ID is 0 for an LVE that does not belong to a reseller. LVEs that belong to a reseller are listed in the same format in `/proc/lve/resellers/lvp<reseller LVE ID>/list`.

First line presents headers for the data.
Second line shows default limits for the server, with all other values being 0.
The rest of the lines present limits & usage data on per <span class="notranslate"> LVE </span> bases.

Version 6 file example:
<div class="notranslate">

```
6:LVE        EP        lCPU        lIO        CPU        MEM        IO        lMEM        lEP        nCPU        fMEM        fEP        lMEMPHY        lCPUW        lNPROC        MEMPHY        fMEMPHY        NPROC        fNPROC
0        0        25        1024        0        0        0        262144        20        1        0        0        262144        100        0        0        0        00
300        0        25        1024        1862407        0        0        262144        20        1        0        0        262144        100        0        31        000
```
</div>

| |  |  | |
|-|--|--|-|
|**Label** | **Description** | **Value** | **Supported versions**|
|<span class="notranslate"> LVE </span> | <span class="notranslate"> LVE ID </span> | number | |
|<span class="notranslate"> EP </span> | Number of <span class="notranslate"> entry processes </span> | number | |
|<span class="notranslate"> lCPU </span> | <span class="notranslate"> CPU </span> Limit | v8 and later: hundredths of a percent of one core (10000 = one full core); v4 and v6: % relative to total <span class="notranslate"> CPU power </span> | |
|<span class="notranslate"> lIO </span> | <span class="notranslate"> IO </span> limit | KB/s for v6 and later, from 1 to 100 for v4 | |
|<span class="notranslate"> CPU </span> | <span class="notranslate"> CPU </span> usage since reboot | in nanoseconds for v6 and later, hertz for v4 | |
|<span class="notranslate"> MEM </span> | Virtual memory usage (always 0 on CloudLinux OS 7 hybrid kernels, CloudLinux OS 8 and later, and Ubuntu) | number of 4k pages | |
|<span class="notranslate"> IO </span> | <span class="notranslate"> IO </span> usage | v10: total KB since the LVE was created, to get KB/s take the difference between two reads and divide it by the seconds between them; KB/s for v6; 0 for v4 | |
|<span class="notranslate"> lMEM </span> | Virtual memory limit (shown but not enforced on CloudLinux OS 7 hybrid kernels, CloudLinux OS 8 and later, and Ubuntu) | number of 4k pages | |
|<span class="notranslate"> lEP </span> | <span class="notranslate"> Entry Processes </span> limit | number | |
|<span class="notranslate"> nCPU </span> | Number of cores limit | number of cores | |
|<span class="notranslate"> fMEM </span> | <span class="notranslate"> Virtual memory </span> faults (always 0 on CloudLinux OS 7 hybrid kernels, CloudLinux OS 8 and later, and Ubuntu) | number of faults | |
|<span class="notranslate"> fEP </span> | <span class="notranslate"> Entry Processes </span> faults | number of faults | v6+|
|<span class="notranslate"> lMEMPHY </span> | Physical memory limit | number | v6+|
|<span class="notranslate"> lCPUW </span> | <span class="notranslate"> CPU </span> weight (not used) | from 1 to 100 | v6+|
|<span class="notranslate"> lNPROC </span> | <span class="notranslate"> Number of processes </span> limit | number | v6+|
|<span class="notranslate"> MEMPHY </span> | Physical memory usage | number of 4k pages | v6+|
|<span class="notranslate"> fMEMPHY </span> | Physical memory faults | number of faults | v6+|
|<span class="notranslate"> NPROC </span> | <span class="notranslate"> Number of processes </span> | number | v6+|
|<span class="notranslate"> fNPROC </span> | <span class="notranslate"> Number of processes </span> faults | number of faults | v6+|
|<span class="notranslate"> IOPS </span> | <span class="notranslate"> IO </span> operations since reboot | number | v8+|
|<span class="notranslate"> lIOPS </span> | <span class="notranslate"> IO </span> operations limit | operations per second | v8+|
|<span class="notranslate"> lNETO </span> | Output traffic limit, not enforced by the kernel | normally 0 | v10|
|<span class="notranslate"> lNETI </span> | Input traffic limit, not enforced by the kernel | normally 0 | v10|
|<span class="notranslate"> NETO </span> | Outgoing traffic | total bytes | v10|
|<span class="notranslate"> NETI </span> | Incoming traffic | total bytes | v10|

On CloudLinux OS 7 hybrid kernels, CloudLinux OS 8 and later, and Ubuntu, use <span class="notranslate"> MEMPHY, lMEMPHY </span> and <span class="notranslate"> fMEMPHY </span> to check memory usage.

## Flashcache

:::tip Note
Available only for x86_64, <span class="notranslate">CloudLinux</span> OS 6 and Hybrid servers
:::

<span class="notranslate"> Flashcache </span> is a module originally written and released by <span class="notranslate">  Facebook (Mohan Srinivasan, Paul Saab </span> and <span class="notranslate"> Vadim Tkachenko </span> ) in April of 2010. It is a kernel module that allows Writethrough caching of a drive on another drive. This is most often used for caching a rotational drive on a smaller solid-state drive for performance reasons. This gives you the speed of an <span class="notranslate"> SSD </span> and the size of a standard rotational drive for recently cached files. <span class="notranslate"> Facebook </span> originally wrote the module to speed up database <span class="notranslate"> I/O </span> , but it is easily extended to any <span class="notranslate"> I/O </span> .

To install on <span class="notranslate"> CloudLinux OS </span> 6 & Hybrid servers:
<div class="notranslate">

```
yum install flashcache
```
</div>

More info on <span class="notranslate"> flashcache </span> : [https://github.com/facebook/flashcache/](https://github.com/facebook/flashcache/)

<span class="notranslate"> ArchLinux </span> has a good page explaining how to use <span class="notranslate"> flashcache </span> :
[https://wiki.archlinux.org/index.php/Flashcache](https://wiki.archlinux.org/index.php/Flashcache)


## OOM killer for LVE processes

When <span class="notranslate">LVE</span> reaches its memory limit, the processes inside that <span class="notranslate"> LVE </span> are killed by <span class="notranslate"> OOM Killer </span> and appropriate message is written to <span class="notranslate"> /var/log/messages </span> . When any <span class="notranslate"> LVE </span> hits huge number of memory limits in short period of time, then <span class="notranslate"> OOM Killer </span> could cause system overload. Starting from kernel 3.10.0-427.18.2.lve1.4.14 ( <span class="notranslate"> CloudLinux OS </span> 7) heavy <span class="notranslate"> OOM Killer </span> could be disabled. If so - lightweight <span class="notranslate"> SIGKILL </span> will be used instead.

:::tip Note
It is recommended to disable OOM killer for LVE processes and use SIGKILL instead
:::

By default <span class="notranslate"> OOM Killer </span> is enabled, to disable it please run:

_For <span class="notranslate"> CloudLinux OS </span> 6_ :
<div class="notranslate">

```
echo 1 > /proc/sys/ubc/ubc_oom_disable
```
</div>

Also, add the following to <span class="notranslate"> _/etc/sysctl.conf_ </span> file to apply the same during boot:
<div class="notranslate">

```
ubc.ubc_oom_disable=1
```
</div>

_For <span class="notranslate"> CloudLinux OS </span> 7:_

<div class="notranslate">

```
echo 1 > /proc/sys/kernel/memcg_oom_disable
```
</div>

Also, add the following to <span class="notranslate">`/etc/sysctl.conf`</span> file to apply the same during boot:

<div class="notranslate">

```
kernel.memcg_oom_disable=1
```
</div>

:::tip Note
The `kernel.memcg_oom_disable` parameter is available on the CloudLinux OS 7 normal kernel. CloudLinux OS 7 hybrid and CloudLinux OS 8 kernels do not have it.
:::


## File system quotas


In <span class="notranslate">**Ext4**</span> file system, the process with enabled capability <span class="notranslate"> CAP_SYS_RESOURCE </span> is not checked on the quota exceeding by default. It allows userland utilities <span class="notranslate"> _selectorctl_ </span> and <span class="notranslate"> _cagefs_ </span> to operate without fails even if a user exceeds a quota.

To disable quota checking in <span class="notranslate">**XFS**</span> file system set <span class="notranslate">`cap_res_quota_disable`</span> option to 1 using the following command:

<div class="notranslate">

```
echo 1 > /proc/sys/fs/xfs/cap_res_quota_disable
```
</div>

## Enter LVE when using cPanel utilities <Badge type="info" text="cPanel"/> <Badge text="CloudLinux OS 7 hybrid"/> <Badge text="experimental" type="warning"/>

cPanel tools might use more resources than desired, so to limit resource usage, you might want to enter the corresponding LVE when using cPanel tools on-behalf of a non-root user.


This feature is considered experimental, as in this case there might be contention for LVE limits between cPanel tools and web-requests for a given user, which might not be suitable.

The <span class="notranslate">`lve_setuid_enter`</span> parameter controls whether you want to enter the corresponding LVE when using cPanel tools on behalf of a non-root user.

By default, the feature is disabled (0), to enable it, run the following for CloudLinux OS 7 hybrid:

<div class="notranslate">

```
echo 1 > /sys/module/kmodlve/parameters/lve_setuid_enter
```
</div>

## Proactive reporting kernel crash events with Sentry and Kernel Panic Receiver

As updating the kernel is one of the most sensitive tasks, we'd like to achieve the maximum stability along the way.
In case something goes wrong, proactive reacting to kernel crashes can help tremendously.

Our new tool, _Kernel Panic Receiver_, released in [June 2020](https://blog.cloudlinux.com/kernel-panic-receiver-a-new-tool-to-organize-kernel-panic-logs) allows you to organize kernel panic logs.
Kernel Panic Receiver is an open-source component designed to pre-emptively resolve any kernel-related issues.

Visit the [Kernel Panic Receiver project GitHub page](https://github.com/cloudlinux/kernel_panic_receiver).

#### Usage

To send required kernel logs from the clients' machines to _Kernel Panic Receiver_, we configure the default Linux kernel feature called _netconsole_.

#### For CloudLinux OS 7-9

The configuration is done by the `initscripts` package, starting from the following versions:

* For CloudLinux OS 7: `9.49.49-1.cloudlinux`
* For CloudLinux OS 8-9: `10.00.4-1.cloudlinux`

On CloudLinux OS 8, the kernel package also requires the `netconsole-service` package.

To update the packages, run the following command:

```
yum update initscripts
```

On CloudLinux OS 8:

```
yum update initscripts netconsole-service
```

#### For CloudLinux OS 10

The configuration is handled by the `tuned-profiles-cloudlinux` package as a separate `cloudlinux-netconsole` service, instead of the `initscripts/netconsole-service` package. The package enables and starts the service on install and on every update.

When a kernel panic occurs, the _netconsole_ module sends logs to our server as plain text via the UDP protocol.

#### What data is transferred by netconsole?

The _netconsole_ sends only OOPs-related messages from the kernel ring buffer. It doesn't transfer any sensitive data, such as usernames, encryption keys, paths, etc. So, there are no security problems you should worry about.

### Disabling the feature

#### For CloudLinux OS 7-9

If you don't want to send us the data, you can turn the _netconsole_ service off (we don't recommend it, though).
To disable transferring the data, just comment the `SYSLOGADDR` parameter in the _netconsole_ config file (`/etc/sysconfig/netconsole`):

```
# For more information about this data transmission, check this page:
# https://cloudlinux.zendesk.com/hc/en-us/articles/360016481200
# SYSLOGADDR=sentrykernel.cloudlinux.com
```

And stop the _netconsole_ service by running the following command:

```
service netconsole stop
```

#### For CloudLinux OS 10

The _netconsole_ functionality is managed by the `cloudlinux-netconsole` service from the `tuned-profiles-cloudlinux` package. The package enables and starts this service on every install and update, so stopping or disabling it does not last. To turn the service off and keep it off after reboots and package updates, mask it:

```
systemctl mask --now cloudlinux-netconsole
```

To check the current state, run `systemctl status cloudlinux-netconsole`.

:::tip Note
_Netconsole_ is used only for Kernel Panic Receiver, so disabling it doesn't lead to issues with other CloudLinux OS services.
:::
