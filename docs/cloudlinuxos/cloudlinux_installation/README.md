# Installation

[[toc]]

## Hardware Compatibility

CloudLinux OS supports all the hardware supported by RHEL/CentOS/AlmaLinux, with few exceptions. Exceptions are usually hardware that require binary drivers, and that doesn't have any open source alternatives.

:::tip Note
CloudLinux OS does not support ARM-based CPUs (e.g. Graviton).
:::

:::warning Warning
In cases where your server hardware is incompatible with any version of RHEL/CentOS/AlmaLinux and CloudLinux OS or our components - we will not be able to provide assistance in adding such hardware support or solving possible issues related to such installation.
:::

:::tip Note
Replacing the server hardware affects specifications and support for such hardware from CloudLinux OS end.
It is most likely that the CloudLinux OS will stop working if you replace any hardware component on the server.

Example: the same HDD/SSD/NVMe model will have a new UUID and CloudLinux OS is mapped to old UUID which break the boot procedure.

In this case, we are not responsible for the CloudLinux OS operation and cannot assist you in restoring the server or adapting CloudLinux OS installation to the new hardware.
:::

There are some incompatible devices with **CL6**:

| |  | |
|-|--|-|
|**Device** | **Binary Driver** | **Source**|
|<span class="notranslate"> B110i Smart Array RAID controller </span> | hpahcisr | [https://h10032.www1.hp.com/ctg/Manual/c01754456](https://h20000.www2.hp.com/bizsupport/TechSupport/Document.jsp?objectID=c01732801)|
|<span class="notranslate"> B120i/B320i Smart Array SATA RAID Controller </span>  | hpvsa | [https://www8.hp.com/h20195/v2/GetPDF.aspx/c04168333.pdf](https://h20000.www2.hp.com/bizsupport/TechSupport/Document.jsp?objectID=c01732801)|
|<span class="notranslate"> SanDisk DAS Cache </span> |  | [https://www.dell.com/en-us/work/learn/server-technology-components-caching](https://www.dell.com/en-us/work/learn/server-technology-components-caching)|


With RHEL8 (**CloudLinux OS 8/CloudLinux OS 7 Hybrid**), some devices are no longer supported.
You can check the entire list here: [Hardware enablement considerations in adopting RHEL 8](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/8/html/considerations_in_adopting_rhel_8/hardware-enablement_considerations-in-adopting-rhel-8#removed-hardware-support_hardware-enablement)

## Software Compatibility

CloudLinux OS is designed to maintain full binary compatibility with CentOS and Red Hat Enterprise Linux (RHEL).

This means that any software, applications, or scripts that run on CentOS or RHEL can run on CloudLinux OS without modification. The operating system ensures broad compatibility with the vast ecosystem of Linux software, providing a seamless and stable environment for hosting providers and users transitioning from other enterprise Linux distributions.

This compatibility extends to package management, system libraries, and core functionality, making CloudLinux OS a reliable drop-in replacement that supports the same software stack as its counterparts.

### ZFS

CloudLinux 8+ provides limited support for ZFS, to the same degree as other RHEL-like distributions. More precisely, that means:

1.  CloudLinux doesn't ship any prebuilt packages of `kmod-zfs` or `zfs-dkms`, etc. But it doesn't restrict customers from using [packages built by the OpenZFS Team](https://openzfs.github.io/openzfs-docs/Getting%20Started/RHEL-based%20distro/index.html) as they are known to be compatible and work fine on CloudLinux and AlmaLinux. In fact, we know that some of our customers are already using them for quite some time.
    1.  The current CloudLinux conversion script (`cldeploy`) does not prevent the conversion of the system with `zfs` modules loaded
1.  CloudLinux tries to keep kABI mostly compatible with RHEL's, so in case ZFS works with the RHEL-like kernel, but not with a similar CloudLinux one, we will accept tickets to fix that
1.  Because ZFS is known to have some lag in adapting to kernel changes, we consider it the customer's responsibility to test the upgradeability of the environment to the most recent kernels and ZFS versions before upgrading the entire fleet.
1.  Most CloudLinux features, like CageFS, should work fine with ZFS-backed mount points, and if not, we will try our best to provide fixes according to severity and demand

:::tip CloudLinux features known to not work with ZFS:

LVE IO Limits (as well as generic cgroups limits) don't work because the ZFS data path bypasses some of the kernel's internals. See related upstream tickets [1](https://github.com/canonical/lxd/issues/7627#issuecomment-671107839), [2](https://github.com/openzfs/zfs/issues/4275#issuecomment-1137332006), [3](https://github.com/openzfs/zfs/issues/1952#issuecomment-148471131). There is also an [ongoing attempt](https://github.com/openzfs/zfs/pull/16205) to implement per-dataset IO limits on the ZFS side.
:::


## Getting a license

You will need a valid activation key, trial or paid, to be able to use your CloudLinux OS server.

### Getting a trial license

A trial activation key can be used to convert your server to CloudLinux OS.

:::tip Note
A trial activation key will be valid for 30 days.
:::

If you have any issues getting an activation key or if you have any questions regarding using your
trial subscription, contact [sales@cloudlinux.com](mailto:sales@cloudlinux.com) and we will help.

To get an activation key, follow these steps:

1. Register with CloudLinux Network: [https://cln.cloudlinux.com/console/register/customer](https://cln.cloudlinux.com/console/register/customer) (skip it if you already registered)
2. You will receive an email with activation link
3. Login at [https://cln.cloudlinux.com/console/auth/login](https://cln.cloudlinux.com/console/auth/login)
4. Choose the appropriate [CloudLinux edition](/introduction/) that suits your needs.
5. Click on `Get Trial Activation Key`.

You will get an activation key that looks like this: `12314-d34463a182fede4f4d7e140f1841bcf2`.

## Converting existing servers

Sometimes it's required to convert already existing servers with CentOS or AlmaLinux and make them CloudLinux OS.

For CloudLinux OS 10, it's the primary installation method.

### CloudLinux OS 10 Subsystem Mode

With CloudLinux OS 10, the system operates in **subsystem mode**. This means that CloudLinux components are added as a layer on top of the base operating system (e.x AlmaLinux), rather than replacing it entirely.

Key differences from previous CloudLinux versions:

* The OS identification files are **not altered** during conversion. The `/etc/os-release` file will continue to identify the operating system as AlmaLinux.
* The `almalinux-release` package remains installed and is not removed.
* The `cloudlinux-release` package does not replace base OS release files.

To detect whether CloudLinux OS is installed and functional on a system, use the `cldetect` or `cldiag` scripts provided by CloudLinux, rather than checking `/etc/os-release`.

### Conversion Process

Use the `cldeploy` script to convert a supported existing server to CloudLinux OS.
Conversion changes packages, repositories, and control panel integration. Its duration depends on the installed software and download speed. Plan a maintenance window. On CloudLinux OS 7 and 8, LVE starts after a reboot into the CloudLinux kernel. On CloudLinux OS 9 and 10, LVE starts during the conversion and needs no reboot: cldeploy 1.136 and later asks for a reboot only when something else still needs one; see [Next steps](#next-steps). On CloudLinux OS 10 with an Intel CPU that supports IBT, this needs `lve` 2.2-19 and `kmod-lve` 2.1-84 or later; with older versions, the script asks for a reboot.

:::warning
Unlike [new server installation](#installing-new-servers),
converting an existing server requires a CloudLinux OS license to be provided.
Please refer to the [guide](#getting-a-license) to get an activation key.
:::

### Requirements

Currently supported operating systems for conversion:
* CentOS 7
* AlmaLinux OS 8-10
* Rocky Linux 8–9 — conversion is supported, but uninstalling CloudLinux OS and restoring Rocky Linux is not supported

:::warning Unsupported operating systems for conversion
* CentOS 8
* CentOS Stream
* Rocky Linux 10
:::

:::warning OS version and edition
Conversion keeps the same major OS version; it is not an upgrade from CentOS 7 to CloudLinux OS 8 or later. CloudLinux OS Solo is not available on CentOS 6 or 7. For Solo, prepare a server with a supported OS and migrate the hosted accounts or services to it. If you use a control panel, follow its migration procedure. Check the [Solo requirements](/introduction/solo/) before choosing the source OS and license.
:::

:::warning SELinux
SELinux is not supported on CloudLinux OS 6 and 7.
SELinux is supported on CloudLinux OS 8+, but might not work or be compatible with control panels and various components.
:::

Supported control panels:
* cPanel ([Documentation](https://docs.cpanel.net/installation-guide/system-requirements-cloudlinux/))
* Plesk
* DirectAdmin
* CyberPanel ([Documentation](https://community.cyberpanel.net/t/1-convert-cyberpanel-to-cloudlinux-os-and-install-cagefs/174))
* InterWorx ([Documentation](https://appendix.interworx.com/current/nodeworx/plugins/install-use-cloudlinux-plugin-interworx.html))
* Webuzo ([Documentation](https://webuzo.com/docs/installing-webuzo/install-cloudlinux-os/))
* AdminBolt ([Documentation](https://docs.adminbolt.com/user-guide/integrations/cloudlinux))

:::warning Other control panels
Control panels not mentioned in the list of supported panels have native integration or integration done by the developer of the panel.
We cannot guarantee the stability or correct operation of CloudLinux components on such panels.
:::

:::warning Control panel compatibility
Some CloudLinux components may not be supported by the control panel itself or the control panel can have its own equivalent of such a component.
You can verify this information when reviewing the system requirements for installing a specific CloudLinux component.
:::


#### CentOS 8 is EOL

CentOS 8 reached End Of Life (EOL) on December 31st, 2021.
If you would like to convert from CentOS 8 to CloudLinux OS 8, follow these steps:

* Convert CentOS 8 to AlmaLinux 8 using [almalinux-deploy](https://github.com/AlmaLinux/almalinux-deploy)
* Convert AlmaLinux 8 to CloudLinux 8 using [cldeploy](/cloudlinux_installation/#cldeploy-explained)


### Downloading and running the conversion script

#### Before you start

1. Confirm that the OS, architecture, virtualization environment, control panel, and intended CloudLinux edition meet the [requirements](#requirements). Also check the requirements of the features you plan to use, such as PHP Selector or AccelerateWP.
2. Have a tested backup of hosted accounts, databases, and server configuration, and know how to restore it. Arrange access to the provider's console or rescue environment in case the server does not boot after conversion.
3. Schedule a maintenance window. Complete any running package installation, OS upgrade, or control panel update first. Do not run two conversions or another package operation at the same time.
4. Confirm that the activation key is valid for the intended edition, or that the server's public IP has the correct IP-based license. Keep the key private.
5. Resolve existing package-manager, repository, and control panel errors before conversion. Repositories must be reachable using valid certificates and credentials. Do not bypass a failed compatibility or certificate check to start conversion.
6. If an earlier conversion stopped, use [Troubleshooting](#troubleshooting) before running these commands. A partially converted server is not a clean starting point.

Run the following commands as `root` to download the script:

```bash
yum install wget -y
wget https://repo.cloudlinux.com/cloudlinux/sources/cln/cldeploy
```

Use an empty working directory for a new conversion so that `wget` does not save a new download as `cldeploy.1` while you continue to run an older `cldeploy` file. Preserve the script used by an interrupted conversion when investigating that run.

#### Check readiness

Review the options supported by the downloaded script:

```bash
bash cldeploy --help
```

The `--precheck` option checks conversion prerequisites and writes `/var/log/cldeploy-precheck.log`.

:::warning Precheck is not a full conversion test
In the public `cldeploy` 1.132 script, `--precheck` can change the system. It can import a package signing key, create or change permissions on `/var/lve`, write a readiness marker there, and automatically disable and remove an enabled Plesk Cgroups Manager extension. The Plesk removal does not require an interactive confirmation in precheck mode; omitting `--noninteractive` does not prevent it.

Run this precheck only when those changes are acceptable within the planned maintenance window, or first assess its behavior on a disposable clone. A newer script version number alone does not establish that precheck is non-mutating; verify the release notes for the exact script you use.

A successful precheck does not prove that registration, package transactions, control panel setup, or the next boot will succeed. Read the reported failures and mandatory changes; the exit code alone is not a readiness verdict.

The basic `--precheck` command below also does not establish eligibility for your chosen edition or license. Check the edition and control panel requirements independently before conversion.
:::

After reviewing this limitation, run:

```bash
bash cldeploy --precheck
```

Resolve the reported prerequisites before starting conversion. Do not use `--skip-os-check`, `--skip-kmod-check`, or `--skip-boot-check` to turn an unsupported configuration into a supported one.

#### Key-based activation

To start a clean conversion with an activation key:

```bash
bash cldeploy -k ACTIVATION_KEY
```

Where `ACTIVATION_KEY` is the one that you got on previous step.
Your CloudLinux OS edition will be detected automatically based on the `ACTIVATION_KEY`.

#### IP-based activation

If your reseller provides you with an IP-based license, confirm that the server's public IP is licensed for the intended edition before conversion. An edition flag does not change or upgrade that license.

To convert server into the CloudLinux OS edition:
```
sh cldeploy -i
```

To convert a server that meets the Admin edition's OS and panel requirements and has an Admin IP-based license:
```
sh cldeploy -i --to-admin-edition
```

### Next steps
Wait for the conversion to finish successfully and review its final instructions. If it reports an error or stops unexpectedly, follow [Troubleshooting](#troubleshooting) before rebooting or rerunning it. An installed `cloudlinux-release` package or a changed OS name alone does not prove that conversion completed.

Review boot warnings even if the script exits successfully. If it reports missing kernel or initramfs files, an unexpected boot entry, or a boot configuration that needs attention, resolve that warning before rebooting. A zero exit code alone does not establish that the next boot is safe.

After a successful conversion with no unresolved boot warnings:

* On CloudLinux OS 7 and 8, LVE comes with the CloudLinux kernel. Reboot your system:

  ```
  reboot
  ```

  After rebooting, check the kernel as described below.

* On CloudLinux OS 9 and 10, LVE already runs when the conversion ends (cldeploy 1.136 and later), and the script says so:

  ```text
  LVE is running: kmod-lve <version> is loaded in the running kernel <kernel>, so LVE needs no reboot.
  ```

  It then prints `No reboot is needed.`, or asks you to reboot the server when convenient and names the reason: a newer kernel, boot parameters of the CloudLinux `tuned` profile that the running kernel was started without, or core packages updated during the conversion. LVE works before that reboot; check it with:

  ```
  lvectl list
  ```

  If the script asks you to reboot the server to apply the changes instead, LVE starts after that reboot.

If a control panel is installed, sign in to it and verify the CloudLinux integration installed during conversion. Check any hosted websites and their database connections before ending the maintenance window. CloudLinux OS 9 and later use an AlmaLinux kernel; they do not require `LVE` in the kernel name.

Features such as PHP Selector, X-Ray, and AccelerateWP have their own installation, licensing, and control panel requirements. A completed OS conversion does not mean that every optional feature has been installed or is supported by the panel. Follow the setup guide for each feature you select: [PHP Selector](/cloudlinuxos/cloudlinux_os_components/#installation-and-update-3), [X-Ray](/cloudlinuxos/shared-pro/#x-ray), or [AccelerateWP](/cloudlinuxos/shared-pro/#getting-started). Verify each selected feature separately.

If you intentionally used `--conversion-only`, the script skipped control panel component installation. Once the OS conversion has completed successfully, follow the [component installation options](/cloudlinuxos/command-line_tools/#cldeploy). `--components-only` installs panel components on a converted system; it does not complete a failed OS conversion or repair registration and package transactions.

#### Checking the booted kernel

:::tip Note
The `LVE` name check below applies to CloudLinux OS 8 and earlier installations that use the CloudLinux LVE kernel, after the reboot that ends the conversion. CloudLinux OS 9 and later use an AlmaLinux kernel and do not require `LVE` in its name.

Do not use the kernel name alone to judge a Solo conversion or a container environment; the expected kernel depends on the edition and virtualization environment. Where the hosting provider controls boot selection, verify the provider's boot settings as well as the guest configuration.
:::

You can check the booted kernel with the following command:

```
uname -r
```

:::warning Note
On an installation that requires the CloudLinux LVE kernel, investigate an unexpected booted kernel before ending the maintenance window. Check the installed kernel and the bootloader or provider's boot selection; consult our [knowledge base](https://cloudlinux.zendesk.com/hc/en-us/) or [support](https://cloudlinux.zendesk.com/hc/en-us/requests/new) if the correct boot configuration is unclear. Absence of `LVE` in the name alone does not indicate a conversion failure on CloudLinux OS 9+, Solo, or a provider-managed container kernel.
:::

#### Automatic hybridization

At the end of converting from CentOS 7.x to CloudLinux OS 7,
the script converts CloudLinux OS 7 to [CloudLinux OS 7 Hybrid](/cloudlinuxos/cloudlinux_os_kernel/#hybrid-kernels).

Automatic hybridization will be performed for the AMD processors with the following CPU families:

* Zen / Zen+ / Zen 2 / Zen 3
* Hygon Dhyana

Automatic hybridization may be skipped by passing extra option '--no-force-hybridize'.
See also [advanced options for cldeploy](/cloudlinuxos/command-line_tools/#cldeploy).

### Minor version step-down

If you are attempting to convert an AlmaLinux machine of a minor OS version higher than the most recent CloudLinux minor version, you won't be able to perform a standard conversion, since the required packages will be missing.

E.g. if the AlmaLinux OS 8.8 has already become publicly accessible, but the latest CloudLinux OS release is still 8.7, a standard conversion will not be possible.

This situation typically occurs after a new AlmaLinux release and persists for several weeks.

If you cannot wait until the corresponding CloudLinux release, you have an option of performing a step-down conversion, in which cldeploy will install the previous CloudLinux OS minor version on your system.

For instance, AlmaLinux 8.8 can be converted to CloudLinux 8.7 in such a scenario.

:::tip Note
At the moment, the step-down conversion is only supported on systems with no panel, cPanel or Plesk.
:::

:::tip Note
When performing a step-down conversion, cldeploy will add MySQL and MariaDB RPM packages to the Yum exclude list, in order to avoid downgrading them to CloudLinux-modified versions.

Not doing so would risk rendering the databases non-functional, since MySQL explicitly does not support minor-version downgrades of its packages.

If you want to update these packages on a step-down converted system, make sure to exclude/disable the CloudLinux package repositories while doing so.
:::

The cldeploy script will automatically detect the latest available CloudLinux version and, depending on the result, will either proceed normally or perform the step-down conversion.

#### Updating systems from a step-down conversion

Once the previously missing minor CloudLinux release becomes available, you will likely want to upgrade to it from a step-down conversion.

To do so, you need to do the following:

* Install the newest available **`cloudlinux-release`** package over the previous one.
   * This will replace the AlmaLinux and CloudLinux package repository configuration files that were modified by cldeploy step-down conversion.
   * Make sure the new files replace the old ones - check for presence of **`.rpmnew`** files in **/etc/yum.repos.d/**. If there are, replace old files with them.
* Update the system normally.
* If you encounter problems with updating MySQL or MariaDB packages, make sure the automatically created excludes were removed from **`/etc/yum.conf`** and/or **`/etc/dnf/dnf.conf`**.

### Troubleshooting

#### Clean conversion or recovery

Choose the next step from the outcome of the previous run:

| Server state | Next step |
| --- | --- |
| Conversion has never run, or it stopped at a prerequisite check before any conversion changes | Resolve the reported prerequisite, then follow [Before you start](#before-you-start) and the normal conversion instructions. |
| Conversion stopped during registration, package installation, or panel setup, or you cannot establish where it stopped | Preserve the existing log and identify the failure below. Do not start another clean conversion against the partial installation. |
| Conversion completed, but a panel feature is missing or reports an error | Check the selected edition, any use of `--conversion-only`, and the feature's panel requirements. Investigate that component instead of converting the OS again. |

:::warning Interrupted conversion and resume
The public `cldeploy` 1.132 script does not provide `--resume`. Do not add this option to that script. Any recovery instructions for a later release must match both the installed script and the state recorded by the original conversion; downloading a newer script does not create missing recovery state for an older failed run.

Do not use `--skip-os-check` as a general recovery command. Do not delete `/etc/cl-convert-saved`, replace OS release packages, or force-remove conflicting packages to make a retry pass. These actions can destroy the information needed to recover safely.

Do not treat `--uninstall` as an automatic rollback of a failed or partial conversion. Returning to a saved pre-conversion state is a separate recovery procedure using a complete, tested backup or a consistent VM snapshot. Follow the applicable backup or hosting-provider restore procedure.
:::

#### Identify the failure

| Reported problem | What to check |
| --- | --- |
| Unsupported source OS, edition, kernel, or panel | Compare the complete combination against [Requirements](#requirements) and the panel's requirements. Use a supported migration path. A license change or a skipped check does not add compatibility. |
| License or registration error | Check the intended edition, activation key validity or licensed public IP, and the server association in [CloudLinux Network](https://cln.cloudlinux.com/). If the error names a network or certificate failure, resolve that cause rather than repeatedly changing the key. |
| Repository, dependency, or conflicting-package error | Read the first failed transaction in the conversion log. Check which repository and package versions it names. Restore access to the intended repositories; do not disable signature checks, remove packages with `rpm --nodeps`, or add `--force-packages-installation` as a general fix. |
| Another package operation is running | Allow the existing update or installation to finish. Do not delete package-manager or conversion lock files to start a second operation. |
| CloudLinux Manager, Python environment, or PHP Selector error | Check the conversion's component-installation result and the affected feature's prerequisites. For a Manager error page, see [CloudLinux Manager fails after conversion](#cloudlinux-manager-fails-after-conversion). An import error or an incorrect panel name needs investigation before reinstalling packages or changing integration files. |

Correcting the reported cause does not by itself establish that a partial conversion can be restarted. Use recovery instructions for that exact failure and script version. If no supported recovery path applies, stop further conversion changes and use the escalation guidance below.

#### Inspect the existing state and logs

The following queries do not install or remove packages:

```bash
cat /etc/os-release
uname -r
rpm -q --qf '%{NAME} %{EPOCH}:%{VERSION}-%{RELEASE}.%{ARCH}\n' cloudlinux-release lve-utils cloudlinux-venv lvemanager cagefs
```

A missing package in this output is information for diagnosis, not an instruction to install it. On CloudLinux OS 10, `/etc/os-release` continues to identify the base OS; see [Subsystem Mode](#cloudlinux-os-10-subsystem-mode).

If `/usr/bin/cldetect` is available, check its view of the edition and control panel:

```bash
/usr/bin/cldetect --detect-edition
/usr/bin/cldetect --detect-cp
```

Compare the detected panel with the panel actually installed. If `cldetect` fails, retain its error rather than treating empty output as "no panel" or "not converted".

Use the logs that the conversion already creates:

* `/var/log/cldeploy.log` — conversion output, including registration, package transactions, and panel setup.
* `/var/log/cldeploy-precheck.log` — readiness checks, if precheck was run.
* `/var/log/cldeploy-debug.log` — system information recorded before conversion, if the run reached that step.
* The package-manager logs for the same time period, such as `/var/log/dnf.log` and `/var/log/dnf.rpm.log` on DNF-based systems, or `/var/log/yum.log` on CentOS 7.

Preserve the failed run's logs before a retry. Review them locally and remove activation keys, passwords, tokens, and private customer information from any copy you share. Do not paste full logs or license keys into a public issue.

#### CloudLinux Manager fails after conversion

On CloudLinux 9 with cPanel, an error page in CloudLinux Manager can remain even when the conversion log looks successful and `cldiag --all` reports no errors. That result covers the checks that ran; it does not establish that every Manager package file or panel integration is healthy.

Versions of `lve-utils` that include the [Manager package checker](/cloudlinuxos/command-line_tools/#check-manager-packages) also run it automatically at the end of `cloudlinux-customizer reconfigure`, after the configuration steps finish. You do not need to run a separate diagnostic command to see these findings. Duplicate packages, missing required packages and file differences produce a `WARNING: CloudLinux Manager may not work correctly` message with installed versions and next steps. An incomplete check produces a separate warning. These messages appear in the configuration output and `/var/log/cloudlinux/clcustomizer.log`.

The warning does not start another package transaction. Follow the recommendation for the reported condition: duplicate entries require investigation, while damaged files may be repaired by reinstalling the affected packages. A missing Manager package is a warning for Shared, Shared Pro and Admin configuration; Solo does not require it. The check does not run during `preconfigure` or when configuration fails before reaching the final check.

Preserve the [existing state and logs](#inspect-the-existing-state-and-logs), including the actual error shown by the panel. Wait for any package installation or update to finish. If `cldiag --help` lists `--check-manager-packages`, run:

```bash
cldiag --check-manager-packages
```

This [checker](/cloudlinuxos/command-line_tools/#check-manager-packages) reports installed versions, duplicate entries and file differences, or explains why the check could not finish. On older versions, or to inspect its findings manually, query the installed packages:

```bash
timeout 30s rpm -q --qf '%{NAME} %{EPOCHNUM}:%{VERSION}-%{RELEASE}.%{ARCH}\n' lvemanager lve-utils
```

Keep every returned row. More than one installed version of the same package and architecture needs investigation. A missing `lvemanager` package is a different case: check whether component installation was intentionally skipped with `--conversion-only`. Reinstalling an absent package will not install it.

If both packages are installed, inspect their installed files:

```bash
timeout 60s rpm -V --noscripts --nodeps --noconfig --noghost --nomtime --nogroup lvemanager lve-utils
```

This command compares installed files with RPM metadata without running package verification scripts or checking dependencies. It excludes configuration and ghost files, modification times and group ownership; LinkSafe can legitimately change the group of packaged files. No output and exit status `0` mean that this file verification found no differences in the checked attributes; they do not prove that Manager works. A nonzero result needs interpretation:

* Missing files or content differences in packaged runtime files can explain a broken installation.
* This raw RPM command may also report regenerated Python cache files. A changed `.pyc` file under `__pycache__` with its corresponding `.py` source present is not, by itself, evidence that reinstallation is needed. The automatic checker filters those cache differences while retaining source-file findings.
* The excluded files and attributes need separate investigation if the panel error points to them. Do not overwrite customized configuration solely to match the original package.
* A database error or timeout is an incomplete check, not evidence of damaged package files. Do not remove RPM database files, rebuild the database, or force-remove packages as part of this procedure.

If the evidence points to damaged files, there are no unresolved duplicate-package or dependency conflicts, and the installed package versions are available from the intended repositories, reinstalling the affected packages can restore their files:

```bash
dnf reinstall lvemanager lve-utils
```

Perform this change during a maintenance window with a current configuration backup. Review the proposed transaction before confirming it. If the installed versions cannot be found or the package manager reports conflicts, stop and resolve that specific repository or transaction problem. Do not substitute forced package removal or another OS conversion.

After a successful reinstall, repeat the package queries and file verification, then reopen Manager in cPanel and retry the operation that failed. The recovery is complete only when that operation works. If it still fails, retain the new error and use the escalation guidance below; do not keep repeating the reinstall.

#### When to stop and escalate

If the recovery procedure is unclear, the server has conflicting release or core packages, or you cannot confirm a safe boot configuration, stop before further package changes or a reboot. Search the [knowledge base](https://cloudlinux.zendesk.com/hc/en-us) for the exact error. If no matching procedure applies, [contact support](https://cloudlinux.zendesk.com/hc/en-us/requests/new) through the private channel with the existing conversion log, the first failed step, the source OS and panel versions, and the command used with secrets removed. Include any changes made after the failure.

This is an exception path for an unsafe or unknown state. For an eligible server that has not been partially converted, the normal conversion and validation steps above are the self-service path.

#### Server panics or reboots during conversion on Intel CPUs with IBT

:::tip Note
This applies to `kmod-lve` older than 2.1-84. `kmod-lve` 2.1-84 and later works with IBT enabled, and since `tuned-profiles-cloudlinux` 0.3-11 the CloudLinux `tuned` profiles of CloudLinux OS 10 keep IBT on.
:::

When converting **AlmaLinux 10 to CloudLinux 10** on a server that Intel CPU supports **IBT** (Indirect Branch Tracking), the server may panic and reboot during the LVE setup step of `cldeploy`, leaving a half-converted system that may not boot back up.

The kernel message (visible on the console, in `/var/log/messages`, or in a kdump vmcore) looks like:

```text
Missing ENDBR: put_filesystem+0x0/0x20
kernel BUG at arch/x86/kernel/cet.c:102!
 ... mount_cgroup_root_fs+0x209/0x260 [kmodlve]
```

**Cause.** The CloudLinux LVE kernel module (`kmod-lve`) older than 2.1-84 requires Intel CET/IBT to be disabled.
The CloudLinux `tuned` profile of `tuned-profiles-cloudlinux` older than 0.3-11 turns it off via the `ibt=off` kernel boot parameter, but that takes effect only after a reboot.
If the module is loaded while IBT is still active - before that reboot - the CPU raises a control-protection fault and the
kernel panics.

**Recovery for an affected server.** Boot once with IBT disabled:

1. At the GRUB boot menu, highlight the default entry and press `e` to edit it.
2. Find the line that starts with `linux` (the kernel command line) and append ` ibt=off` to its end.
3. Press `Ctrl+X` (or `F10`) to boot with that parameter.

Once the server is back up, verify that the conversion left the CloudLinux `tuned` profile active, and update `kmod-lve` to 2.1-84 or later, the first version that works with IBT enabled:

```bash
tuned-adm active                 # expect a "cloudlinux-*" profile
dnf update kmod-lve
```

IBT stays off as long as `tuned-profiles-cloudlinux` is older than 0.3-11: its CloudLinux `tuned` profile sets `ibt=off` permanently, so after a normal reboot `grep -o 'ibt=off' /proc/cmdline` prints `ibt=off`. From 0.3-11, which requires `lve` 2.2-19 or later, the profile leaves IBT on, and LVE loads a `kmod-lve` of 2.1-84 or later with it.

If the conversion did not finish, or LVE does not run after a normal boot (`lvectl list` fails), attach
`/var/log/cldeploy.log` and contact [CloudLinux support](https://cloudlinux.zendesk.com/hc/en-us).

:::tip Note
Up-to-date CloudLinux LVE packages avoid this: while IBT is active, the `lve` package does not load a `kmod-lve` older than 2.1-84, and loads LVE on a later boot, with `ibt=off` or after `kmod-lve` is updated to 2.1-84 or later. A `kmod-lve` of 2.1-84 or later is loaded right away (`lve` 2.2-19 and later).
:::

### How to enable Secure Boot for CloudLinux 9+

#### Overview
CloudLinux 9 and above use a non-modified AlmaLinux kernel.
To make Secure Boot work with CloudLinux's kernel module, you need to enroll the CloudLinux secure boot key onto your server.
The following procedure shows how to do it.

#### Requirements
* UEFI support
* mokutil package installed
* Access to server's BIOS options menu and boot screen

:::tip **Note!**
Starting from kernel 5.14.0-362.8.1.el9_3 and kmod_lve-2.1-20 Secure Boot is available without importing the CloudLinux key.
:::

#### Procedure
1. Download CloudLinux key:
    ```
    wget https://repo.cloudlinux.com/cloudlinux/SECURE-BOOT-KEY-cloudlinux-kmod.der
    ```
2. Import the key:
    ```
    mokutil --import SECURE-BOOT-KEY-cloudlinux-kmod.der
    ```
   When prompted, enter a password of your choice. This password will be used when enrolling the key into the MOK list.
3. Reboot server. Upon rebooting, the "Shim UEFI key management" screen appears. Press any key withing 10 seconds to proceed.
4. Enroll the key:

* Select **`Enroll MOK`**\
![UEFI blue screen titled Perform MOK management; white menu with Enroll MOK option highlighted](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/1.webp)

* Select **`View key 0`**\
![UEFI Enroll MOK menu in bordered box; View key 0 highlighted above Continue](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/2.webp)

* Make sure that CloudLinux's Secure Boot Key information is displayed\

* Press the **Esc key** when you are finished\
![UEFI text view of CloudLinux kernel modules signing key serial, validity dates, and fingerprint](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/3.webp)

* Select **`Continue`** on the screen from Step 2
It will ask "Enrol the key(s)?".\
Select **`Yes/OK`**\
![UEFI dialog Enroll the key(s)? with two-item menu; Yes selected below No](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/4.webp)

* Enter the password you used for importing the key (point 2.ii)\
![UEFI MOK screen: Enroll the key(s)? heading; Password label in box with bracketed password input](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/5.webp)

* Select **`Reboot`** (Older versions may say **`Continue boot`**)\
![UEFI Perform MOK management menu with Reboot option highlighted in white-bordered box](/images/cloudlinuxos/cloudlinux_installation/cl9_secureboot/6.webp)

You can now enable Secure Boot in the BIOS options menu.

#### Useful Commands
* `mokutil --sb-state` (to check current Secure Boot state);
* `mokutil --list-enrolled` (to show list of enrolled keys).

#### Remove the CloudLinux key from the MOK list
:::warning Warning
Do not delete the key when Secure Boot is enabled - server will be unable to boot
:::

1. Disable Secure Boot
2. `mokutil --delete SECURE-BOOT-KEY-cloudlinux-kmod.der`
3. `mokutil --list-delete` (to check the key to be deleted)
4. Reboot the system and go through the MOK management process to complete the deletion from the MOK list.

### Technical Details: cldeploy

By its design, CloudLinux OS is very close to the upstream operating system - RHEL.
This makes the conversion process relatively straightforward: CloudLinux OS 7 and 8 require just one reboot, and on CloudLinux OS 9 and 10 LVE starts without one.

#### Installation Process

Here's what the cldeploy script does when you run it:

* Backups the original repository settings into <span class="notranslate">`/etc/cl-convert-saved`</span>.
* Backups RHEL system ID into <span class="notranslate">`/etc/cl-convert-saved`</span> (RHEL systems only).
* Installs CloudLinux repository settings & imports CloudLinux RPM key.
* Replaces redhat/centos-release/almalinux-release, redhat-release-notes, redhat-logos with CloudLinux versions.
* Removes cpuspeed RPM (as it conflicts with CloudLinux limits).
* Reinstall CloudLinux version of rhnlib/rhnplugin.
* Checks for binary kernel modules, finds replacement if needed.
* Detects OVH servers and fixes mkinitrd and possible boot issues.
* Detects Linode servers and fixes grub issues.
* Checks if LES is installed.
* Checks that <span class="notranslate">`/etc/fstab`</span> has correct <span class="notranslate">`/dev/root`</span>
* Checks for EFI and performs the necessary configuration.
* Installs CloudLinux kernel, lve-utils, liblve, lve-stats RPMs.
* On CloudLinux 10: installs ALT-ELS repository packages (`alt-common-release`, `els-php-release`, `els-python-release`, `els-nodejs-release`, `els-ruby-release`) required for PHP, Python, NodeJS, and Ruby Selectors. See [ALT-ELS repositories](/cloudlinuxos/cloudlinux_os_components/#alt-els-repositories-cloudlinux-10) for details.
* Installs CloudLinux Manager for the supported control panels.
* Installs mod_hostinglimits Apache module <sup>*</sup>:
  * RPM install for supported control panels;
  * On Plesk, replaces psa-mod_fcgid* with mod_fcgid;
  * Perform CustomBuild tool execution for DirectAdmin.
* On CloudLinux OS 9 and 10 (cldeploy 1.136 and later): checks that LVE runs, and says whether a reboot is still needed and why.

#### Uninstallation Process

To uninstall CloudLinux, run the following command:
```
cldeploy -c
```
or equivalently:
```
cldeploy --uninstall
```

Here's what the cldeploy script does during uninstallation:

* Restores CentOS/AlmaLinux repositories, and almalinux-release/centos-release/release-notes/logos.
* Removes lve, mod_hostinglimits, lve-stats, lvemanager packages.
* mod_hostinglimits RPM is removed.

:::tip Note
**cldeploy doesn't remove the kernel** to prevent situations where the server has no kernels and won't boot.
Instead, the script provides instructions on how you could remove it manually later, when it is safe to do so.
:::

On cPanel servers, rebuilding Apache with EasyApache will complete the reversion, but doesn't have to be performed immediately.

On DirectAdmin servers, rebuilding Apache with custombuild will complete the reversion, but doesn't have to be performed immediately.

More information is also available here: [Uninstall CloudLinux](/cloudlinuxos/cloudlinux_installation/#uninstalling).


## Installing new servers

All CloudLinux OS editions may be installed using one ISO and source.

:::tip
After installing CloudLinux OS from the ISO, you can switch between different editions by updating the license key. This flexibility allows you to upgrade or change editions without reinstalling the operating system. To switch editions:

1. **Obtain the new activation key** for the desired CloudLinux OS edition from the [CloudLinux Network (CLN)](https://cln.cloudlinux.com/console/auth/login).
2. **Re-register your server** with the new key by running the following command as the root user:
```
rhnreg_ks --activationkey=<new_activation_key> --force
```
Replace `<new_activation_key>` with the activation key for your new edition.
For IP-based licenses, use the following command instead:
```
clnreg_ks --force
```
:::

:::warning CloudLinux OS 10
CloudLinux OS 10 ISOs are not available.
Please use the [conversion procedure](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers) on AlmaLinux 10 to create new CloudLinux OS 10 servers.
:::

### Downloading ISO

You can download the latest CloudLinux OS ISO and use it to install CloudLinux OS on your server:

* CloudLinux OS 9

  * x86_64 version: [https://www.repo.cloudlinux.com/cloudlinux/9/iso/x86_64/](https://www.repo.cloudlinux.com/cloudlinux/9/iso/x86_64/)

* CloudLinux OS 8

  * x86_64 version: [https://www.repo.cloudlinux.com/cloudlinux/8/iso/x86_64/](https://www.repo.cloudlinux.com/cloudlinux/8/iso/x86_64/)

* CloudLinux OS 7

  * x86_64 version: [https://repo.cloudlinux.com/cloudlinux/7/iso/x86_64/](https://repo.cloudlinux.com/cloudlinux/7/iso/x86_64/)

* CloudLinux OS 6

  * x86_64 version: [https://repo.cloudlinux.com/cloudlinux/6/iso/x86_64/](https://repo.cloudlinux.com/cloudlinux/6/iso/x86_64/)
  * i386 version: [https://repo.cloudlinux.com/cloudlinux/6/iso/i386/](https://repo.cloudlinux.com/cloudlinux/6/iso/i386/)


There are multiple ISO types available:

* `CloudLinux-*-boot.iso` - this ISO is made specifically for network installation and does not contain any packages inside.
* `CloudLinux-*-dvd1.iso` - this one contains all packages from network installation repository,
  so you can set up any possible configuration without network access.
* `CloudLinux-*-minimal.iso` - this one contains only minimal set of packages to set up light server without GUI and Development tools.

### Installing using the Graphical User Interface

The graphical installation interface is the preferred method of manually installing CloudLinux OS.
It allows you to have full control over all available settings, including disk partitioning and storage configuration.

The graphical mode is used by default when you boot the system from the local media. Mount and boot the image, then follow the steps.

#### Language Selection

The first screen displayed is the language selection page.

![CloudLinux 8.7 graphical installer welcome: language list, English locale column, Continue and Quit](/images/cloudlinuxos/cloudlinux_installation/welcome_page.webp)

First, find your preferred language in the left column and than select locale in the right one.
Selected language will be used during installation and also as a default language of the installed system.

After you select your language and locale, click `Continue` to confirm your selection
and proceed to the [Installation Summary](#installation-summary).

#### Installation Summary

The Installation summary screen is the main dashboard of your installation parameters.
Most of the options which can be configured during the installation can be accessed from here.

![Installation Summary installer screen: localization, software, system, user settings with warning icons](/images/cloudlinuxos/cloudlinux_installation/installation_summary.webp)

The summary screen displays links to other configuration screens, those links can be in
several different states, which are graphically indicated:

- Grayed out link means that the installer is currently updating this sections.
  Please wait a little before accessing this section.

- A warning symbol next to an icon means that a screen requires your attention before you start the installation.

- Links without warning symbol mean that screen does not require your attention.
  You can still change your settings in these screens, but it is not required to start installation.

#### Choosing the Installation Source

The first thing that you should define is where the system will be installed from.
There are basically two options:

- ISO file
- On the network


#### On the Network Source

Use this option to download packages to be installed from a network location.
This is the preferred way as you automatically receive all critical bug fixes that may affect installation.

:::tip Note
Most likely your network is not configured by default,
so you can see the URL configuration field greyed out, like on the screenshot below. Please refer to the Network Configuration screen first to set up a network connection.
:::

![Installation Source screen: On the network selected, http URL field empty, ISO option not selected](/images/cloudlinuxos/cloudlinux_installation/installation_source_gray_network.webp)

The correct installation URL for CloudLinux OS is

```text
https://repo.cloudlinux.com/cloudlinux/8/BaseOS/x86_64/kickstart/
```

Type in installation URL in the corresponding field, configure proxy if needed and press the `Done` button.

![Installation Source: On the network with repo.cloudlinux.com kickstart URL, proxy, additional repos area](/images/cloudlinuxos/cloudlinux_installation/installation_source_network_address.webp)


#### ISO File Source

This option is primary used as an alternative when you don't have internet connection on a target server.
It is only available if you downloaded Minimal or DVD ISO which contains some bundled packages in.

![Installation Source: ISO file selected with VMware NVMe EFI partition chosen; network option inactive](/images/cloudlinuxos/cloudlinux_installation/installation_iso_source.webp)

Tick the `ISO file` checkbox and press the `Done` button.

#### Next Steps

After clicking `Done`, you will be redirected to the [Installation Summary](./#installation-summary) screen
where [Installation source](./#choosing-the-installation-source) and [Software Selection](./#software-selection) links
will be greyed and the `Downloading package metadata` message wll be shown.

![Installation Summary: Installation Source and Software Selection greyed with Downloading package metadata](/images/cloudlinuxos/cloudlinux_installation/installation_source_gray_working.webp)

Please hold on while that message disappears and proceed to the [Software Selection](./#software-selection) section.

![Installation Summary with Software Selection row highlighted blue showing CloudLinux OS Shared/Pro minimal](/images/cloudlinuxos/cloudlinux_installation/installation_source_gray_done.webp)


#### Software Selection

The Software Selection screen allows you to choose a Base Environment and Add-ons.
These options control which software packages will be installed on your system during the installation process.

This screen is only available if Installation Source is properly configured and only after the installer
has downloaded package metadata from the source.

It is not possible to select specific packages during a manual installation, you can only select pre-defined environments and add-ons.

You should choose the CloudLinux OS, and the edition that matches your license will be set up at this stage:
 ![Software Selection screen: CloudLinux OS (minimal) base selected; add-on checkboxes for PHP, Node.js, Python, Ruby versions](/images/cloudlinuxos/cloudlinux_installation/software_selection.webp)


Then, on the right side of the screen, select one or more add-ons which you want to install by ticking the
check boxes next to each add-on.

#### Final Preparations

Installation is almost done, all you need to do is to [configure your installation target](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/installation_guide/sect-disk-partitioning-setup-x86)
using the `Installation Destination` menu and create your [Root Password](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/installation_guide/sect-configuration-progress-menu-x86#sect-account-configuration-x86).

Doing that, the `Begin installation` button becomes blue, so click it.

![Installation Summary screen: blue Begin Installation; CloudLinux OS Solo minimal; root set; wired network; HTTP source](/images/cloudlinuxos/cloudlinux_installation/installation_available.webp)

After this point, the installation process actually starts and changes are being made to your selected disks.
It is not possible to go back to the Installation Summary and change any settings configured there;
if you need to do so, you must wait for the installation process to finish, reboot your system, log in and change your settings
on the installed system.

The bottom of the screen shows a progress bar and a message informing you of the current progress of the installation.
When the installation finishes, you can press the Finish installation button
to reboot your computer and log in to your newly installed system.

:::warning Warning
Before you finish the installation and reboot, either remove the media
which you used to start the installation, or make sure that your system tries to boot
from the hard drive before trying removable media. Otherwise, your computer will start the installer again instead of the installed system.
:::

![Installation Progress complete bar; message and blue Reboot System button; orange EULA notice banner](/images/cloudlinuxos/cloudlinux_installation/installation_done.webp)

#### Next Steps

Reboot your system, login and check EULA which is located in the `/usr/share/cloudlinux-release/EULA`.

Next, [activate your installation](#license-activation) in order to get updates.


### License Activation

To register your **CloudLinux OS** server with CloudLinux Network using activation key, run the following command:

```
yum install rhn-setup
/usr/sbin/rhnreg_ks --activationkey=<activation key>
```

Where &lt;activation key&gt; is like `1231-2b48feedf5b5a0e0609ae028d9275c93`

If you have IP based license, use the `clnreg_ks` command instead:

```
yum install rhn-setup
/usr/sbin/clnreg_ks --force
```


## Cloud Provider Images (CloudLinux OS Legacy (Shared) only)

* [OpenStack QEMU/KVM](https://download.cloudlinux.com/cloudlinux/images/#kvm-tab)
* [VMware](https://download.cloudlinux.com/cloudlinux/images/#vmware-tab)
* [Google Cloud Engine](https://download.cloudlinux.com/cloudlinux/images/#gce-tab)
* [Amazon Web Services](https://download.cloudlinux.com/cloudlinux/images/#aws-tab)
* [Alibaba Cloud](https://download.cloudlinux.com/cloudlinux/images/#ali-tab)
* [Xen](/cloudlinux_installation/#installing-new-servers)
* [CloudLinux Azure Images](./#cloudlinux-azure-images)

:::warning CloudLinux OS 10
CloudLinux OS 10 images are not available.
Please use the [conversion procedure](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers) on AlmaLinux 10 to create new CloudLinux OS 10 servers.
:::

### CloudLinux Azure Images

We build and release CloudLinux 7.9 and CloudLinux 8.6 for Azure and upload to the [Mircosoft Azure Community Galleries](https://learn.microsoft.com/en-us/azure/virtual-machines/share-gallery-community?tabs=cli).

Images are built in both types Azure supports: *gen1 (BIOS based)* and *gen2 (UEFI based)*. CloudLinux Images could be found in the following regions: *West Europe, Germany West Central, Southeast Asia, East US, West US 2*. A publisher of CloudLinux Images in Azure is *cloudlinux*. Community gallery name is *cloudlinux-cbc76afd-63bc-4f6e-b801-65bd2f1ab0a0*.

How to use CloudLinux Image in Azure:

* When creating Virtual Machine, while choosing what OS should be used, click See al images.
   ![Azure Create a virtual machine Basics form: Ubuntu image; red lines mark title and See all images link](/images/cloudlinuxos/cloudlinux_installation/AzureVirt.webp)
* Switch from Marketplace to Community images.
   ![Azure Select an image: red arrow to Community Images (PREVIEW) in sidebar; community images table](/images/cloudlinuxos/cloudlinux_installation/AzureSwitch.webp)
* Search by typing *cloudlinux* or filter by *Publisher* which is also *cloudlinux* or *Azure Compute Gallery* which is *cloudlinux-cbc76afd-63bc-4f6e-b801-65bd2f1ab0a0*.
   ![Azure Community Images: cloudlinux search and publisher or gallery filters with red oval; cloudlinux-7 and 8 gen1 or gen2 rows](/images/cloudlinuxos/cloudlinux_installation/AzureSearch.webp)
* Choose a suitable image. Check that the Publisher of the selected images is *cloudlinux* and Public Gallery Name is *cloudlinux-cbc76afd-63bc-4f6e-b801-65bd2f1ab0a0*.


### Xen Images

:::tip Note
We do not provide Xen images of CloudLinux OS Legacy (Shared) anymore, use [ISO images](#installing-new-servers) instead
:::

## Provider-specific guidelines (CloudLinux OS Legacy (Shared) only)

* [Amazon Web Services](/cloudlinuxos/cloudlinux_installation/#aws)
* [H-Sphere](/cloudlinuxos/cloudlinux_installation/#h-sphere)
* [DigitalOcean](/cloudlinuxos/cloudlinux_installation/#digitalocean)
* [Linode](/cloudlinuxos/cloudlinux_installation/#linode)
* [Virtuozzo and OpenVZ](/cloudlinuxos/cloudlinux_installation/#virtuozzo-and-openvz)

### AWS

CloudLinux OS Legacy (Shared) image list can be found *[here](https://download.cloudlinux.com/cloudlinux/images/#aws-tab)*.

If you are going to use CloudLinux OS Legacy (Shared) with cPanel image, you may find useful the following *[article](https://cloudlinux.zendesk.com/hc/en-us/articles/360014130320-How-to-get-CloudLinux-OS-with-cPanel-AMI-working-on-AWS)*.

### H-Sphere

* [Requirements](/cloudlinuxos/cloudlinux_installation/#requirements)
* [Converting from mod_fastcgi to mod_fcgid](/cloudlinuxos/cloudlinux_installation/#converting-from-mod-fastcgi-to-mod-fcgid)
* [Older versions of H-Sphere](/cloudlinuxos/cloudlinux_installation/#older-versions-of-h-sphere)

:::tip Note
For H-Sphere 3.5+
Please note, that CageFS and PHP Selector are not supported for H-Sphere
:::

#### Requirements

1. CloudLinux OS with liblve 0.8 or later.
2. Apache 2.2.x or 1.3.
3. mod_suexec should be enabled.

To achieve optimal performance, we recommend to [convert from mod_fastcgi to mod_fcgid](/cloudlinuxos/cloudlinux_installation/#converting-from-mod-fastcgi-to-mod-fcgid).

There is no need to install mod_hostinglimits – it comes built in with H-Sphere. Once you load kernel from CloudLinux OS Legacy (Shared) with liblve 0.8 or later – it will get enabled.

You can check if LVE is enabled by running:
<span class="notranslate"> </span>
```
ps aux | grep httpd | grep DLIBLVE
```

If you see no output, it means that Apache didn't pick up LVE. Try checking file <span class="notranslate">` /hsphere/cloudlinuxos/scripts/apache-get-env.sh`</span>

The following lines should be there:
<div class="notranslate">

```
if [ -e /usr/lib64/liblve.so.0 -o -e /usr/lib/liblve.so.0 ]; then
APENV_DSSL="$APENV_DSSL -DLIBLVE"
fi
```

</div>

If those strings are absent, you should add it, after:

<div class="notranslate">

```
else
APENV_DSSL='-DSSL'
fi
###
```

</div>

and before:

<div class="notranslate">

```
# this is used by apacheGetEnv.pm perl module
if [ "$1" = 'show' ] ; then
set | egrep "^APENV_"
fi
```

</div>

strings.

Restart Apache afterward.

:::tip Note
Don't forget to [convert from mod_fastcgi to mod_fcgid](/cloudlinuxos/cloudlinux_installation/#converting-from-mod-fastcgi-to-mod-fcgid).
:::

#### Converting from mod_fastcgi to mod_fcgid

To achieve the best results in productivity and stability we recommend converting from <span class="notranslate">`mod_fastcgi`</span> to <span class="notranslate">`mod_fcgid`</span>.

:::tip Note
H-Sphere 3.6.3+
:::

1. Download our fcgi.conf file:

<div class="notranslate">

```
wget -O /hsphere/local/config/httpd2/fcgi.conf https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/fcgi.conf
```
</div>

2. Edit <span class="notranslate">`~httpd2/conf/extra/httpd-hostinglimits.conf`</span> to the following state:

<div class="notranslate">

```
######
LoadModule hostinglimits_module /hsphere/cloudlinuxos/apache2/modules/mod_hostinglimits.so

<IfModule mod_hostinglimits.c>
SkipErrors Off
AllowedHandlers cgi-script %php% fcgid-script application/x-miva-compiled
DenyHandlers hs-php5-script hs-php53-script hs-php54-script
Include /hsphere/local/config/httpd2/fcgi.conf

</IfModule>
#######
```
</div>

3. Go to <span class="notranslate">`P.Servers > web server [Config]`</span> and be sure to have enabled:
   * <span class="notranslate">`apache_version=2`</span>
   * <span class="notranslate">`apache_mpm=prefork`</span>
   * <span class="notranslate">`apache_fastcgi`</span>
   * <span class="notranslate">`apache_fcgid`</span>
   * <span class="notranslate">`PHP version/mode: php_fastcgi`*</span>

:::tip Note
*No changes needed to `httpd.conf.tmpl.custom` or `usermodule.phpmode` as this version provides its own mod_fcgid.
:::

#### Older versions of H-Sphere

1. Compile mod_fcgid module:

<div class="notranslate">

```
yum install gcc liblve-devel zlib-devel openssl-devel
wget https://apache.osuosl.org//httpd/mod_fcgid/mod_fcgid-2.3.9.tar.gz
tar zxvf mod_fcgid-2.3.9.tar.gz
cd mod_fcgid-2.3.9/
APXS=/hsphere/cloudlinuxos/apache2/bin/apxs ./configure.apxs
make
mv modules/fcgid/.libs/mod_fcgid.so /hsphere/cloudlinuxos/apache2/modules
```
</div>

2. Download and apply patch [https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/usemodule.phpmode.patch](https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/usemodule.phpmode.patch) to `/hsphere/local/config/scripts/usemodule.phpmode`:

 <div class="notranslate">

```
wget https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/usemodule.phpmode.patch
patch /hsphere/local/config/scripts/usemodule.phpmode usemodule.phpmode.patch
```

</div>

3. If `/hsphere/local/config/httpd2/httpd.conf.tmpl.custom` does not exists – create it:

<div class="notranslate">

```
cp -rp /hsphere/local/config/httpd2/httpd.conf.tmpl /hsphere/local/config/httpd2/httpd.conf.tmpl.custom
```
</div>

Download and apply patch [https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/httpd.conf.tmpl.patch](https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/httpd.conf.tmpl.patch) to the <span class="notranslate">`/hsphere/local/config/httpd2/httpd.conf.tmpl.custom`</span>:

<div class="notranslate">

```
wget https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/httpd.conf.tmpl.patch
patch --fuzz=3 /hsphere/local/config/httpd2/httpd.conf.tmpl.cusom  httpd.conf.tmpl.patch
```

</div>

4. Download pre-defined config file [https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/fcgi.conf](https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/fcgi.conf) to `/hsphere/local/config/httpd2`:

<div class="notranslate">

```
wget -O /hsphere/local/config/httpd2/fcgi.conf https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/fcgi.conf
```

</div>

5. Download our wrapper file [https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/php-wrapper](https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/php-wrapper) into <span class="notranslate">`/hsphere/cloudlinuxos/php5/bin/`</span> and make it executable:

<div class="notranslate">

```
wget -O /hsphere/cloudlinuxos/php5/bin/php-wrapper https://repo.cloudlinux.com/cloudlinux/sources/mod_fcgid-hsphere/php-wrapper
chmod 755 /hsphere/cloudlinuxos/php5/bin/php-wrapper
```

</div>

6. Change permissions for <span class="notranslate">`/hsphere/local/home`</span> to 755:

<div class="notranslate">

```
chmod 755 /hsphere/local/home
```

</div>

7. Edit <span class="notranslate">`~httpd2/conf/extra/httpd-hostinglimits.conf`</span> and add DenyHandlers, so section will look like:

<div class="notranslate">

```
<IfModule mod_hostinglimits.c>
SkipErrors Off
AllowedHandlers cgi-script %php% fcgid-script application/x-miva-compiled
DenyHandlers hs-php5-script hs-php53-script hs-php54-script
</IfModule>
```

</div>

8. Configure physical server from H-Sphere admin > E.Manager > P.Servers > server_name [parameters] icon, settings should be:

<div class="notranslate">

```
apache_version = 2
apacha_fastcgi = yes
apache_status = yes
```
</div>


![H-Sphere web config form: apache 2 and prefork; red boxes highlight apache_fastcgi and apache_status rows checked](/images/cloudlinuxos/cloudlinux_installation/sshot-2013-07-30-21-25-48.webp)

9. Set PHP configuration to:

<div class="notranslate">

```
php_libphp5 enabled but not default
php_fastcgi5 enabled and is default
```
</div>

![H-Sphere PHP Configuration table: red box on PHP 5 php_libphp5 and php_fastcgi5 rows; both enabled, fastcgi5 default](/images/cloudlinuxos/cloudlinux_installation/sshot-2013-07-30-21-31-05.webp)

Other options could be configured according to personal needs.

When done - click <span class="notranslate">_SUBMIT_</span> to apply changes.

:::tip Note
After updating H-Sphere software on web server with CloudLinux OS Legacy (Shared) you need to re-apply step 2 (patch usemodule.phpmode) and restart apache with `/hsphere/cloudlinuxos/scripts/apache-restart` script.
:::

### DigitalOcean

* [Adding CloudLinux OS image to DigitalOcean](/cloudlinuxos/cloudlinux_installation/#adding-cloudlinux-os-image-to-digitalocean)

How to make CloudLinux OS work on DigitalOcean:

DigitalOcean doesn't support custom kernels. The droplet (VM) always runs DigitalOcean's kernel. CloudLinux OS requires its own kernel. To enable CloudLinux OS work on DigitalOcean droplets, we provide ability to boot into CloudLinux OS kernel using `kexec` functionality.

How does this work:

* <span class="notranslate"> cldeploy </span> script checks for presence of <span class="notranslate">`/etc/digitalocean`</span>. If the file detected, we assume that this is DigitalOcean droplet;
* <span class="notranslate">`kexec-tools`</span> are installed;
* <span class="notranslate">`kexec`</span> script will be created in <span class="notranslate">`/etc/rc.d/init.d/`</span> and set to run right after <span class="notranslate">`rc.sysinit`</span>.

When executed, script <span class="notranslate">`/etc/rc.d/init.d/kexec`</span> detects the latest installed CloudLinux OS kernel, and loads that kernel.

If the system cannot boot into CloudLinux OS kernel (due to any reason), subsequent reboot will skip <span class="notranslate">`kexec`</span>, allow droplet to boot into DigitalOceans' kernel.

To disable booting into Cloudlinux OS kernel, run:

<div class="notranslate">

```
chkconfig --del kexec
```
</div>

To re-enable booting into CloudLinux OS kernel, run:
<div class="notranslate">

```
chkconfig --add kexec
```
</div>

#### Adding CloudLinux OS image to DigitalOcean

Custom images are Linux distributions that have been modified to fit the specific needs of DigitalOcean users. You can find some basics of importing a custom CloudLinux OS image below.

Importing custom images to DigitalOcean is free, as you are only charged for the storage of your image. To save money, you can easily import your image, start a Droplet from your image, and delete the image, so you don’t incur any storage costs.

Below, we will describe how to add a qcow2 (QEMU/KVM) CloudLinux OS image as a custom image. You can find more information on image options at [https://www.digitalocean.com/docs/images/custom-images/overview/](https://www.digitalocean.com/docs/images/custom-images/overview/)

1. To choose the right image, navigate to [https://images.cloudlinux.com/](https://images.cloudlinux.com/). Several different images are available for download (with and without a control panel).

![CloudLinux download site OpenStack QEMU/KVM tab with instructions and qcow2 image link and checksum](/images/cloudlinuxos/cloudlinux_installation/cloudlinuximages.webp)

2. Copy the link for the image you are going to use and log into [cloud.digitalocean.com](https://blog.digitalocean.com/custom-images/cloud.digitalocean.com).

Click <span class="notranslate">_Images_</span> on the left of the screen and then choose <span class="notranslate">_Custom Images_</span>. Click the <span class="notranslate">_Import via URL_</span> button and paste the CloudLinux OS Legacy (Shared) image link.

![DigitalOcean Images page: red circle on Custom Images tab; red arrow to Import via URL; empty custom images state](/images/cloudlinuxos/cloudlinux_installation/customimages.webp)

There are several options here, but the most important is <span class="notranslate">_Choose a datacenter region_</span>, i.e. which datacenter region your Droplets should be created in for this image.

![DigitalOcean Upload an Image dialog: qcow2 filename, distribution CentOS, New York datacenter region 3](/images/cloudlinuxos/cloudlinux_installation/uploadimage.webp)

Click the <span class="notranslate">_Upload Image_</span> button and wait until the image is successfully uploaded.

3. Add your public key to access your droplets using key-based authentication: navigate to the <span class="notranslate">_Security_</span> sidebar menu and click the <span class="notranslate">_Add SSH Key_</span> button.

You can find more information about creating/adding SSH keys in [this article](https://www.digitalocean.com/docs/droplets/how-to/add-ssh-keys/).

![DigitalOcean New SSH key modal: SSH key content textarea, Name field mykey, Add SSH Key button](/images/cloudlinuxos/cloudlinux_installation/addsshkey.webp)

4. You will then be able to start a CloudLinux OS Droplet using the image.

   :::tip Note
   Your Droplet will be created in the same datacenter that your custom image resides in.
   :::

![DigitalOcean Custom Images table: More menu open; red arrow points to Start a droplet on CloudLinux image row](/images/cloudlinuxos/cloudlinux_installation/startdroplet.webp)

5. Now, use your preferred SSH client software to connect to your Droplet. You can find more information on SSH client setup [here](https://www.digitalocean.com/docs/droplets/how-to/connect-with-ssh/).

![PuTTY SSH client window: root login, public-key auth line, CloudLinux droplet hostname shell prompt](/images/cloudlinuxos/cloudlinux_installation/sshclient.webp)


### Linode

* [CloudLinux OS on Linode KVM](/cloudlinuxos/cloudlinux_installation/#cloudlinux-os-on-linode-kvm)
* [CloudLinux OS on Linode Xen](/cloudlinuxos/cloudlinux_installation/#cloudlinux-os-on-linode-xen)

:::warning Warning
If you are installing CloudLinux OS 8, please make sure you’ve read [https://www.linode.com/community/questions/19397/i-just-upgraded-my-centos-8-linode-and-now-it-wont-boot-how-do-i-fix-this-proble](https://www.linode.com/community/questions/19397/i-just-upgraded-my-centos-8-linode-and-now-it-wont-boot-how-do-i-fix-this-proble)
:::


#### CloudLinux OS on Linode KVM

To install CloudLinux OS 7 on Linode KVM server you should perform the following steps:

1. Deploy CL to your Linode following the steps from *[this section](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers)*.

2. Install grub on your system:

<div class="notranslate">

```
yum install grub2
```
</div>

3. Add to <span class="notranslate">`/etc/default/grub`</span> the following parameters:

<div class="notranslate">

```
GRUB_TIMEOUT=10
GRUB_CMDLINE_LINUX="console=ttyS0,19200n8"
GRUB_DISABLE_LINUX_UUID=true
GRUB_SERIAL_COMMAND="serial --speed=19200 --unit=0 --word=8 --parity=no --stop=1"
```
</div>

4. Update grub config:

<div class="notranslate">

```
grub2-mkconfig -o /boot/grub/grub.cfg
```
</div>

5. Edit your Linode profile, change the boot settings to <span class="notranslate">`GRUB 2`</span> .

6. Reboot your Linode.

After reboot you will have fully operational CloudLinux OS 7 system and can proceed with other configuration you need.

#### CloudLinux OS on Linode Xen

To install CloudLinux OS 7 on Linode Xen please perform the following steps:

1. Deploy CL to your Linode following the steps from *[this section](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers)*.

2. Create the file <span class="notranslate">`/boot/grub/menu.lst`</span> with the following content:

<div class="notranslate">

```
timeout 5
title CloudLinux 7.1, $KVERSION
root (hd0)
kernel /boot/vmlinuz-$KVERSION root=/dev/xvda1 ro quiet
initrd /boot/initramfs-$KVERSION.img
```
</div>

where <span class="notranslate">`$KVERSION`</span> is the version of the installed CloudLinux OS 7 kernel.

:::tip Note
You will need to update <span class="notranslate">`/boot/grub/menu.lst`</span> manually after every kernel update.
:::

3. Switch boot settings to <span class="notranslate">`pv-grub-x86_64`</span> and switch off <span class="notranslate">`Auto-configure networking`</span> in Linode settings.

4. Reboot your Linode.

In case if you will migrate to KVM later you will need only switch the boot settings to <span class="notranslate">`GRUB 2`</span>.


### Virtuozzo and OpenVZ

* [Virtuozzo 7 and OpenVZ 7](/cloudlinuxos/cloudlinux_installation/#virtuozzo-7-and-openvz-7)
* [Virtuozzo 6 and OpenVZ 6](/cloudlinuxos/cloudlinux_installation/#virtuozzo-6-and-openvz-6)


#### Virtuozzo 7 and OpenVZ 7


To use CloudLinux Shared Pro in Virtuozzo container, please update the next packages to the specified versions (or higher):

* alt-php-ssa-0.3-4
* alt-php-xray-0.5-8
* cloudlinux-linksafe-1-5.2
* accelerate-wp-1.0-11
* lvemanager-7.7.5-2
* alt-python27-cllib-3.2.32-1
* pam_lve-0.4-3
* lve-wrappers-0.7.7-1
* lve-utils-6.4.3-1
* cagefs-7.5.1-1
* liblve-2.1-11
* tuned-profiles-cloudlinux-0.2-3


#### Available Functionality

* [Lsapi](/cloudlinuxos/cloudlinux_installation/#lsapi)
* [AccelerateWP](/cloudlinuxos/cloudlinux_installation/#acceleratewp)
* [Hardened PHP](/cloudlinuxos/control_panel_integration/#hardened-php)
* [Website monitoring and Slow Site Analyzer](/cloudlinuxos/lve_manager/#website-monitoring-tool-and-slow-site-analyzer)
* [X-Ray](/solo/manager/#x-ray)
* [CageFS](/cloudlinuxos/cloudlinux_installation/#cagefs)
* [PHP Selector](/cloudlinuxos/cloudlinux_installation/#php-selector)
* [Wizard](/cloudlinuxos/cloudlinux_installation/#cloudlinux-wizard)
* [Dashboard](/cloudlinuxos/cloudlinux_installation/#dashboard)
* [Python Selector](/cloudlinuxos/cloudlinux_installation/#python-selector)
* [Node.js Selector](/cloudlinuxos/cloudlinux_installation/#node-js-selector)


#### Requirements

* [Virtuozzo 7](https://wiki.openvz.org/Virtuozzo) as server system
* Virtuozzo container with CloudLinux Shared Pro 8
* cloudlinux-updates-testing repo is enabled (+ `yum clean all`)

#### How to install

1. Prepare Virtuozzo container with ostemplate almalinux-8-x86_64
2. Enter to the container
3. Install cPanel:
```
cd /home && curl -o latest -L https://securedownloads.cpanel.net/latest && sh latest
```
4. Download and start cldeploy:
```
wget https://repo.cloudlinux.com/cloudlinux/sources/cln/cldeploy
chmod 775  cldeploy
./cldeploy -k SHARED_PRO_CLN_KEY_HERE --testing-repo
```
5. You don't need to restart the container after the cldeploy script finished execution.


#### CloudLinux Wizard

Wizard is a tool to set up CloudLinux OS components.

In the current version only the lsapi module can be installed.

![WHM CloudLinux Manager wizard Install LSAPI card with orange mod_ruid2 incompatibility warning](/images/cloudlinuxos/cloudlinux_installation/WizardVZ.webp)

#### Dashboard

CloudLinux OS dashboard provides a quick overview of statistics and all administrative information for server administrators.

In the current version only statistics about the lsapi module is available.

![WHM CloudLinux Manager Dashboard tab: Mod_lsapi enabled card, version details, orange refresh banner](/images/cloudlinuxos/cloudlinux_installation/DashboardVZ.webp)

#### Lsapi

To install Lsapi via CloudLinux Wizard, please turn off mod_ruid2 in EasyApache 4 -> Apache Modules.

:::tip Note
For EasyApache select `Currently Installed Packages`.
:::

![WHM EasyApache 4 overview: Apache 2.4 and PHP 7.4/8.0 installed packages with Customize button](/images/cloudlinuxos/cloudlinux_installation/LsapiVZ1.webp)

![WHM EasyApache 4 Apache Modules: search ruid, mod_ruid2 listed with toggle switched off](/images/cloudlinuxos/cloudlinux_installation/LsapiVZ2.webp)

![WHM CloudLinux wizard modal: mod_suexec not installed recommendation with OK button](/images/cloudlinuxos/cloudlinux_installation/LsapiVZ3.webp)


:::tip Note
Currently mod_suexec is not available in containers and will be released in future versions. Just ignore this message, click "ok" and continue installing lsapi via the Wizard.
:::

You can find the complete lsapi documentation [here](https://docs.cloudlinux.com/cloudlinuxos/cloudlinux_os_components/#apache-mod-lsapi-pro).

#### AccelerateWP

If you'd like to try Smart Advice and AccelerateWP you should participate in the Beta tester program. To become a beta tester, please send your request at our Beta program page with the signup form [here](https://www.cloudlinux.com/wp-performance/). Once you submit the request, we will send you a confirmation email with program details, terms of use, and installation instructions.

All additional information can be found [here](https://docs.cloudlinux.com/cloudlinuxos/shared-pro/acceleratewp).


#### CageFS

You can find CageFS documentation [here](/cloudlinuxos/cloudlinux_os_components/#cagefs).

:::warning Attention!
[Kernel config variables](/cloudlinuxos/cloudlinux_os_kernel/#kernel-config-variables) are not available for the Virtuozzo container!
:::


#### PHP Selector

#### How to install

1. To install via SSH, update your packages in the container:
   ```sh
   yum update alt-python27-cllib pam_lve lve-wrappers lve-utils liblve tuned-profiles-cloudlinux lvemanager
   ```
2. The following commands can be executed via SSH or via CloudLinux Wizard
   **Via SSH:**
   ```sh
   yum install cagefs
   yum groupinstall alt-php
   cagefsctl –init
   ```
   **Via CloudLinux Wizard (cPanel only):**
   ![CloudLinux Manager Configure your OS: CageFS, Install LSAPI, Configure PHP cards with toggles checked](/images/cloudlinuxos/cloudlinux_installation/CLWizardInstallation.webp)
3. Make sure compatible handlers are installed:
   **Via SSH:**
   ```
   yum install ea-apache24-mod_suexec
   yum install ea-apache24-mod_suphp
   ```
   **Or**<br>
   [Install lsapi](/cloudlinuxos/cloudlinux_os_components/#installing-on-cpanel-servers-with-easyapache-4)<br>
   **It's also possible to install via CloudLinux Wizard:**<br>
   The `mod_suexec` and `mod_suphp` can be installed via cPanel EasyApache4 installation tool.<br><br>
4. Make sure users are enabled in the CageFS:
   ![WHM CloudLinux Manager Users tab: account table; CageFS toggle off for zoya, on for marta](/images/cloudlinuxos/cloudlinux_installation/UsersEnabled.webp)

Useful links:

* [General information and requirements](/cloudlinuxos/cloudlinux_os_components/#general-information-and-requirements-5)
	* [Installation and update](/cloudlinuxos/cloudlinux_os_components/#installation-and-update-3)
	* [Installation instructions for cPanel users](/cloudlinuxos/cloudlinux_os_components/#installation-instructions-for-cpanel-users)
* [Uninstalling](/cloudlinuxos/cloudlinux_os_components/#uninstalling-3)
	* [Configuration and using](/cloudlinuxos/cloudlinux_os_components/#configuration-and-using)
	* [Bundled PHP extensions](/cloudlinuxos/cloudlinux_os_components/#bundled-php-extensions)


#### Python Selector

Python Selector for Virtuozzo is available starting from the following packages version:

* lve-2.1-14
* alt-python27-cllib-3.2.47-1
* lvemanager-7.8.8-1
* cagefs-7.5.5-1

Please update or install the packages mentioned above using the following command:

```
yum update lve alt-python27-cllib lvemanager cagefs --enablerepo=cloudlinux-updates-testing
```

The installation of Python Selector is available via CloudLinux Wizard. Aslo, the information about manual installation can be found [here](/cloudlinuxos/cloudlinux_os_components/#cpanel-2).

Information about working with Python Selector via GUI can be found [here](/cloudlinuxos/lve_manager/#python-selector-2).


#### Node.js Selector

Node.js Selector for Virtuozzo is available starting from the following packages version:

* lve-2.1-14
* alt-python27-cllib-3.2.47-1
* lvemanager-7.8.8-1
* cagefs-7.5.5-1

Please update or install the packages mentioned above using the following command:

```
yum update lve alt-python27-cllib lvemanager cagefs --enablerepo=cloudlinux-updates-testing
```

#### Installation for cPanel

To use Node.js Selector, install Node.js packages by running the following command:

```
yum groupinstall alt-nodejs
```

CloudLinux OS 7 supports both `ea-ruby24-mod_passenger` and `ea-ruby27-mod_passenger`.

:::tip Note
The `ea-apache24-mod-alt-passenger` is deprecated in favor of `ea-ruby24-mod_passenger` and `ea-ruby27-mod_passenger`.
:::

#### General Information

General information can be found [here](/cloudlinuxos/cloudlinux_os_components/#general-information-and-requirements-7).

#### Requirements

Information about Requirements can be found [here](/cloudlinuxos/cloudlinux_os_components/#requirements-2).

#### Limitations

Information about limitations can be found [here](/cloudlinuxos/cloudlinux_os_components/#limitations).

If during Node.js Selector usage on cPanel servers you get "ENOMEM npm ERR! errno-12" error, try to increase Memory limit in cPanel WHM → Server Configuration → Tweak Settings → System → Max cPanel process memory, then restart cPanel service with the following command to apply changes:

```
systemctl restart cpanel.service
```

#### Node.js Deployment

Information about Node.js deployment can be found [here](/cloudlinuxos/cloudlinux_os_components/#node-js-deployment).

#### Remote Usage of Node.js Interpreters

Information about Remote usage of Node.js interpreters can be found [here](/cloudlinuxos/cloudlinux_os_components/#remote-usage-of-node-js-interpreters).

#### Node.js Selector UI

Information about working with Node.js Selector via UI can be found [here](./lve_manager/#node-js-selector-2).



#### FAQ

**Q: My CloudLinux Manager-> options menu is empty.**

A: You don't have AccelerateWP enabled and PHP X-Ray enabled, so there is nothing to configure. Install and enable any of those features to see settings. This minor UI issue will be fixed in future updates.

**Q: Dashboard says both: that data is updated and that I need to refresh it and both panels never disappear.**

A: Just click the refresh button and reload the page, data will be loaded soon.

**Q: Website monitoring does not appear enabled after clicking the toggle.**

A: Just reload the page, the feature will be displayed as active.

**Q: Website monitoring proposes me to enable autotracing while I disable it.**

A: Issue is known and will be fixed soon.


#### Known Restrictions and Issues

1. We do not recommend using [disk quota](https://access.redhat.com/documentation/en-us/red_hat_enterprise_linux/7/html/storage_administration_guide/ch-disk-quotas) inside of containers - PHP Selector may be not functional for a user when disk quota is exceeded for the user.

2. The following systemd directives may break CageFS inside containers:
   * PrivateDevices
   * PrivateMounts
   * PrivateTmp
   * ProtectSystem
   * ReadOnlyDirectories
   * ReadWriteDirectories
   * InaccessibleDirectories
   * ProtectHome

3. Some servers require increasing `fs.ve-mount-nr` on the host node. If it wasn't done, then:
   * CageFS will throw errors related to mounting e.g. `Can't mount jail for user`, `mount(2) system call failed: Cannot allocate memory` etc.
   * on a host node (but not in the container!) there will be errors `reached the limit on mounts` in `/var/log/messages` throwed by kernel

   To increase `fs.ve-mount-nr` on a host node:
   * add <span class="notranslate">`fs.ve-mount-nr = 15000`</span> to <span class="notranslte">`/etc/sysctl.conf`</span>;<br/>
   * apply it with the <span class="notranslate">`sysctl -p`</span> command.

   In some very rare cases the value should be increased higher, up to 50000.

#### Virtuozzo 6 and OpenVZ 6

#### Installation

:::tip Note
Make sure all containers are stopped prior to doing this operation. Or reboot the server after the installation.
:::

:::tip Note
Please make sure you have <span class="notranslate">`vzkernel-headers`</span> and <span class="notranslate">`vzkernel-devel`</span> packages installed.
:::

<div class="notranslate">

```
yum install vzkernel-headers vzkernel-devel

wget -P /etc/yum.repos.d/ https://repo.cloudlinux.com/vzlve/vzlve.repo
yum install lve-kernel-module
```

</div>


This will setup LVE module for VZ kernel, as well as DKMS to update that module each time VZ kernel is updated.

After this is done, you can add LVE support for any container on a node, at any time.

To make CloudLinux OS work inside VZ container, VZ node has to be enabled. This should be done for any container where LVE support needs to be added:


<div class="notranslate">

```
vzctl set CT_ID --devnodes lve:rw --save
```

</div>

To disable LVE support for Container:

<div class="notranslate">

```
vzctl set CT_ID --devnodes lve:none --save
```

</div>

Inside the container, follow [standard CloudLinux installation procedures](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers).

CloudLinux OS Legacy (Shared) license is required for each VZ container.

:::tip Note
Some servers require increasing `fs.ve-mount-nr` on host node, otherwise CageFS will throw errors. Look for details [here](./#known-restrictions-and-issues)
:::

#### Available functionality

* CageFS
* PHP Selector
* max entry processes
* mod_lsapi
* MySQL Governor





## LILO boot loader

CloudLinux OS can be deployed on servers that don't have grub installed, by installing <span class="notranslate">`хороgrub`</span> first.

To do that:

1. Make sure grub and kernel packages are not excluded. Edit file <span class="notranslate">`/etc/yum.conf`</span> and check <span class="notranslate">`exclude=`</span> line for presence of <span class="notranslate">`kernel* grub*`</span>.

2. Backup lilo config file:

<div class="notranslate">

```
mv /etc/lilo.conf /etc/lilo.conf.bak
```
</div>

3. Convert to CloudLinux OS Legacy (Shared) using <span class="notranslate"> [deploy2cl](/cloudlinuxos/cloudlinux_installation/#converting-existing-servers)</span> utility.

4. Check <span class="notranslate">`grub.conf`</span> – it should be configured automatically:

 <div class="notranslate">

 ```
 cat /boot/grub/grub.conf
 ............

default=0
timeout=5
 title CloudLinux Server (2.6.18-294.8.1.el5.lve0.7.33)
      kernel /boot/vmlinuz-2.6.18-294.8.1.el5.lve0.7.33 root=/dev/sda1  ro
      root (hd0,0)
      initrd /boot/initrd-2.6.18-294.8.1.el5.lve0.7.33.img
      title linux centos5_64
      kernel /boot/bzImage-2.6.33.5-xxxx-grs-ipv4-64 root=/dev/sda1  ro
      root (hd0,0)
```
</div>

5. Install grub to master boot record:

 <div class="notranslate">

 ```
 /sbin/grub-install /dev/sda
 ```
 </div>

6. Reboot and check that you are running CloudLinux OS . <span class="notranslate">`uname -r`</span> should show something like: <span class="notranslate">`2.6.18-294.8.1.el5.lve0.7.33`</span>.


## Switching to a different license type

You can convert your existing CloudLinux OS installation to a different license type, such as CloudLinux OS Legacy (Shared).

1. Obtain a new activation key from [CLN](https://cln.cloudlinux.com)
2. Run `rhnreg_ks --force --activationkey=<new_activation_key>`

You can pass the `--migrate-silently` argument to skip the confirmation prompt.

## Uninstalling

Depending on the current system and saved conversion metadata, `cldeploy` can remove CloudLinux components and convert the system to AlmaLinux or CentOS*. This is not a complete restoration of the pre-conversion state. For an interrupted conversion, follow [Troubleshooting](#troubleshooting) before attempting further changes.

The public `cldeploy` 1.132 script does not support automatic conversion back to Rocky Linux.

:::warning
CentOS Linux 8 reached End Of Life (EOL) on December 31st, 2021. You can still uninstall CloudLinux and return to CentOS 8, but we don't guarantee stable operation of the system and its repositories after this action.
:::

The following actions will be taken:

1. LVE related packages will be removed.
2. CloudLinux OS repositories & <span class="notranslate">yum</span> plugin will be removed.
3. AlmaLinux or CentOS* repositories will be set up.

In the end, the script will provide instructions on how to finish the conversion back to AlmaLinux or CentOS*. That will require removal of CloudLinux OS kernel (manual step), and installation of AlmaLinux or CentOS* kernel (if needed).

:::warning
Do not forget to free up a CloudLinux OS Legacy (Shared) license by removing the server from the [Servers section of your CLN account](https://docs.cloudlinux.com/cln/dashboard/#servers). After that, if you don't intend to use the license anymore, you can [remove it](https://docs.cloudlinux.com/cln/dashboard/#cloudlinux-os-activation-keys) to avoid being billed for it.
:::

To uninstall CloudLinux OS, run:

```
wget -O cldeploy https://repo.cloudlinux.com/cloudlinux/sources/cln/cldeploy
sh cldeploy -c
```

Now you have converted back to AlmaLinux or CentOS* and it is the time to install kernel.

To delete CloudLinux OS kernel, run (change the kernel package name to the one you've been using):


```
rpm -e --nodeps $(rpm -qa | grep kernel | grep lve)
```

To install new AlmaLlinux or CentOS* kernel once you deleted CloudLinux OS kernel, run the following command:

```
yum install kernel
```

If `yum` says that the latest kernel is already installed, it is OK.

Please check your bootloader configuration before rebooting the system.

To remove unused kmods and lve libs, run:

```
yum remove lve kmod*lve*
```

Kernel package and related LVE packages should be deleted and the required kernel will be installed.

Before the reboot, the following command should be executed for restoring Apache and httpd.conf without mod_hostinglimits:

```
/usr/local/bin/ea_install_profile --install /etc/cpanel/ea4/profiles/cpanel/default.json
```

:::tip Note
Some of the packages from CloudLinux OS repo will still be present. They are the same as AlmaLinux or CentOS* packages, and don't have to be removed. They will be updated in the future from AlmaLinux or CentOS* repositories, as new versions come out.
:::
