export const entries=[]
function group(category,owner,data,tool='Bash'){
 for(const row of data.trim().split('\n')){
 const [example,why,how,result,fix,pkg,manual,level='Beginner']=row.split('|')
 const name=example.split(' ')[0],origin=pkg||owner
 const url=manual?.startsWith('https://')?manual:origin===shell?'https://www.gnu.org/software/bash/manual/bash.html':origin===gnu?'https://www.gnu.org/software/coreutils/manual/html_node/'+name+'-invocation.html':'https://man.archlinux.org/man/'+(manual||name+'.1')+'.en'
 entries.push({tool,category,example,why,how,result,fix,url,origin,level})
 }}
const shell='Bash builtin · part of this shell. Other shells can differ.',gnu='GNU Coreutils · standard on many Linux desktops. BusyBox options can differ.',util='util-linux · usually preinstalled on Linux.',proc='procps-ng · called procps on Debian.',system='systemd tools · may be absent in containers and WSL.'
group('Navigation',gnu,`
pwd|Print working directory to see where you are.|Bash reads the current working directory.|A path from / identifies your location.|Use pwd -P to resolve symbolic links.|${shell}
ls -a|List names including hidden files.|-a includes names starting with a dot.|A single dot means here and two mean the parent.|Check pwd if names are missing.
cd ..|Change directory to go up one level.|The shell changes its own location to the parent.|Normally silent. Verify with pwd.|At the root you cannot go higher.|${shell}
tree -L 2|See which files belong to each folder.|-L 2 limits the walk to two levels.|Indented branches show the nesting.|Use ls separately if tree is unavailable.|Optional tree package.
`)
group('Files',gnu,`
touch draft.txt|Create an empty practice file.|A missing file is created. An existing one gets new timestamps.|Check its size and time with ls -l.|Choose a new name to avoid altering timestamps.
mkdir practice|Make a directory to organize work.|Create a folder under the current one.|Usually silent. Check ls.|If it exists already inspect it first.
cp -i notes.txt backup.txt|Make a second copy.|Source comes first. -i asks before overwriting.|Look for both names after success.|Decline unexpected replacement prompts.
mv -i draft.txt final.txt|Rename or move a draft.|The destination comes last. -i asks before replacing.|After success only the new name remains.|If the destination is a directory the file goes inside.
rm -i draft.txt|Remove a disposable file.|Remove unlinks a name. -i asks before removal.|A negative reply keeps the file.|Real removal bypasses the bin. Use only the simulator.|||Intermediate
rmdir practice|Remove an empty directory.|The system first checks for contents.|Nonempty folders are refused.|Check hidden files with ls -a first.
cat notes.txt|Read a short file.|Concatenate sends file contents to standard output.|Lines appear in order.|Use less for long files.
less notes.txt|Read long text a screen at a time.|The viewer opens a window onto the file.|Space advances through the text.|Press q to return to Bash.|Optional less pager.
head -n 3 notes.txt|Preview the beginning.|-n 3 selects the first three lines.|Short files may show fewer lines.|Check spelling and case if missing.
tail -n 3 notes.txt|Read the latest lines in a log.|-n 3 selects the final three lines.|Lines keep their original order.|Check that the program still writes to this file.
wc -l notes.txt|Count complete lines.|-l counts newline characters.|A number followed by the filename is the count.|An unfinished last line may be missed.
`)
group('Text processing',gnu,`
grep -n rain notes.txt|Find lines mentioning rain.|-n includes line numbers with matching text.|Exit code 1 means no match.|Try -i to ignore capital letters.|GNU grep · usually installed.|https://www.gnu.org/software/grep/manual/grep.html
awk '{print $1}' notes.txt|Read the first column.|Quotes protect the program. $1 means first whitespace-separated field.|One field appears per row.|Names containing spaces span fields.|POSIX awk language via gawk or mawk.|https://www.gnu.org/software/gawk/manual/gawk.html|Intermediate
sed 's/rain/sun/' notes.txt|Preview a text change.|The stream editor replaces the first rain per line.|Output changes while the original stays intact.|Keep the single quotes around the rule.|GNU sed on many Linux systems.|https://www.gnu.org/software/sed/manual/sed.html|Intermediate
cut -d, -f1 scores.csv|Read a simple comma-separated list.|-d, separates on commas and -f1 selects field one.|First fields appear on screen.|Quoted commas need a dedicated reader.
sort names.txt|Order a list.|Compares lines using language settings.|Reordered lines appear without editing the file.|Try -n to sort numbers by value.
uniq -c names.txt|Count adjacent repeats.|-c counts each run of identical lines.|One line per run with its count.|Sort first to combine separated repeats.
`)
group('Searching','',`
find . -name '*.txt'|Search subfolders for text files.|Start here at dot. Quotes leave the star for find to interpret.|Paths ending in .txt appear.|Permission errors mean some folders were skipped.|GNU Findutils · standard on many distributions.|https://www.gnu.org/software/findutils/manual/html_mono/find.html
locate notes.txt|Look up a path quickly.|Search a saved index of names.|Matches may include stale paths.|Use find for current results.|Optional plocate or mlocate with an index.|plocate.1
which python3|Find an executable.|Search directories in PATH for a matching program.|A path identifies a candidate.|Aliases can override it. Check type.|Optional which utility.
whereis ls|Find a program and related manuals.|Check standard binary and documentation locations.|Several paths may follow the name.|Use type to check the shell choice.|${util}
type cd|Discover where a command comes from.|Bash checks its definitions and PATH.|cd is identified as a builtin.|Use type -a to list alternatives.|${shell}
`)
group('Permissions',gnu,`
chmod u+x practice.sh|Allow an owner to run a trusted script.|Change mode adds execute permission for the owner.|An x appears in owner permissions under ls -l.|Read scripts before trusting them.|||Intermediate
chown --help|Study ownership changes.|Change owner normally takes an account and file. Help changes nothing.|Usage explains owner and group fields.|Changing owners usually needs special authority.|||Advanced
chgrp --help|Learn group reassignment.|Change group normally takes a group and filename. Help only prints rules.|Usage shows the argument order.|Check group membership with id.|||Intermediate
umask -S|See permission limits for new files.|The mask removes requested permissions. -S shows allowed ones symbolically.|u, g and o identify owner, group and others.|Existing files are unaffected.|${shell}||Intermediate
whoami|Check your effective identity.|Convert the effective user number into a name.|One account name appears.|If unexpected check id before changes.
id|Check group access.|Read current user and group identifiers.|uid identifies a user and gid a group.|Changed groups may require a fresh login.
passwd -S|Review password status.|-S reads account status without requesting a password.|Fields show password state and age.|Never provide a password to a practice site.|Linux shadow utilities.||Intermediate
useradd -D|Inspect new user defaults.|-D alone lists settings without creating anyone.|Fields can include the default shell.|Extra options may change defaults. Keep this read-only.|Linux shadow utilities.|useradd.8|Advanced
usermod --help|Understand account updates.|Help prints options without modifying accounts.|Look for home and group settings.|Changing groups incorrectly can remove access.|Linux shadow utilities.|usermod.8|Advanced
`)
group('Processes',proc,`
ps -ef|Take a process snapshot.|-e selects all processes and -f shows fuller details.|PID identifies a process. PPID identifies its parent.|Keep command lines private because they can contain secrets.
top|Watch busy tasks.|Sample running processes repeatedly.|Rows show processor and memory usage.|Press q to leave. One spike is not a trend.
htop|Browse active tasks interactively.|Read Linux process information repeatedly.|Bars show changing load.|Use q to leave and avoid signal controls.|Optional htop package.
kill -l|Learn process signals.|-l lists signals without sending one.|TERM names a request to stop.|Sending signals can lose work. Only list them here.|${shell}||Intermediate
jobs -l|Find tasks managed by this shell.|-l includes process numbers alongside job numbers.|Empty means no jobs in this shell.|Use ps for other sessions.|${shell}
`)
group('System information',proc,`
uname -r|Check the Linux kernel release.|-r selects the running kernel version.|The version describes the kernel.|Read /etc/os-release for the distribution.|${gnu}
hostnamectl status|Check the machine name.|Request settings from the system hostname service.|Fields may include system and kernel.|Use uname -n if the service is absent.|${system}
uptime|See how long the system has run.|Read elapsed time and recent load.|Averages cover one, five and fifteen minutes.|Load is not a percentage.
free -h|Check working memory.|-h displays readable sizes.|Available estimates memory usable without swapping.|Low free memory alone may just reflect caching.
`)
group('Storage',util,`
df -h .|Check space on this filesystem.|-h scales sizes. Dot selects the filesystem holding this directory.|Available applies to the whole filesystem.|Use du for one folder.|${gnu}
du -sh .|Measure directory space.|-s summarizes the tree and -h scales sizes.|One total describes this folder.|Unreadable subfolders can reduce the count.|${gnu}
lsblk|See disks and partitions.|Read device relationships from Linux.|Indented rows show divisions of disks.|An unmounted disk is not necessarily empty.
mount|See attached filesystems.|No arguments lists attachments without adding any.|Rows connect devices with paths.|Use findmnt for clearer filtering.||mount.8
umount --help|Learn to detach a filesystem.|Help explains unmount syntax without detaching anything.|Usage shows where the attachment path goes.|Close open files before attempting real removal.||umount.8|Advanced
`)

group('Networking','Linux iproute2 package.',`
ip addr show lo|Inspect your own loopback interface.|addr show reads addresses and lo selects the internal connection.|127.0.0.1 normally points back to your own machine.|This cannot verify external connectivity.||ip-address.8
ss -s|Summarize network connections.|Socket statistics with -s requests totals only.|Counts describe communication endpoints by type.|Changing counts are normal. Read the units carefully.||ss.8
ping -c 2 127.0.0.1|Check the local network stack.|-c 2 limits echo requests to two on this computer.|Reply times measure local round trips.|Some environments restrict echo requests. This does not test internet access.|Linux iputils package.|ping.8
curl --version|Check which transfer methods curl supports.|The version flag reads the tool build without connecting.|Protocols lists supported transfer methods.|Check the actual binary with type curl.|Optional curl package.|https://curl.se/docs/manpage.html
wget --version|Check the download tool before using it.|The version flag prints compiled capabilities offline.|A version and feature list describe this build.|Check installed options before using a tutorial for another release.|GNU Wget package.|https://www.gnu.org/software/wget/manual/wget.html
dig -v|Identify your domain name lookup utility.|-v requests the version without asking a name server.|A version identifies the installed tool.|A missing command often means the DNS tools package is absent.|BIND tools · dnsutils on Debian or bind-utils on Fedora.|https://bind9.readthedocs.io/en/latest/manpages.html
`)
group('Archives','GNU gzip package.',`
tar -tf notes.tar|Check an archive before opening it.|-t lists members and -f specifies the archive.|Stored paths appear without extraction.|Avoid extracting untrusted paths or replacing existing work.|GNU tar package.|https://www.gnu.org/software/tar/manual/tar.html
gzip -k notes.txt|Compress a file while keeping the original.|-k keeps the input and creates a smaller representation when possible.|Look for notes.txt.gz. Tiny files may grow.|Do not overwrite an existing archive.|GNU gzip package.|https://www.gnu.org/software/gzip/manual/gzip.html
gunzip -t notes.txt.gz|Check a compressed file for damage.|-t tests decompression without writing a replacement.|Success is normally silent.|A failed check suggests damage. Keep the original.|GNU gzip package.|https://www.gnu.org/software/gzip/manual/gzip.html
zip practice.zip notes.txt|Bundle a file for sharing.|The archive name comes first, then the source.|The tool reports which entry was added.|Choose a fresh archive name to avoid updating an existing one.|Optional Info-ZIP zip package.
unzip -l practice.zip|Inspect a ZIP file.|-l lists stored entries without writing them.|Names and sizes help estimate extracted space.|Check for unexpected paths and huge sizes before extraction.|Optional Info-ZIP unzip package.
`)
group('Services',system,`
systemctl list-units --type=service|See services managed in the background.|Ask systemd for loaded units and filter to services.|Rows show current states. Inactive units can be omitted.|Use --all for inactive loaded units too.||systemctl.1|Intermediate
journalctl -n 5|Check recent system events.|-n 5 requests the last five accessible log entries.|Times and messages help trace a problem.|Users see only permitted logs. Avoid sharing private entries.||journalctl.1|Intermediate
`)
group('Scheduling','Cron service · cron on Debian or cronie on Fedora and Arch.',`
man 8 cron|Learn what cron does before scheduling work.|Open the administration manual for the background service. Cron checks recurring schedules.|The service description explains timing rules.|On Cronie systems try man 8 crond.|Cron documentation and man-db. Cron is a service, not normally run interactively.|cron.8|Intermediate
crontab -l|Check recurring work for your account.|-l lists your schedule without editing it.|Each entry contains a timing rule and command.|No crontab means no personal schedule. The service must also be running.|||Intermediate
at -l|Check one-time jobs.|-l lists queued tasks for your account.|Numbers identify pending jobs.|No entries may mean no queued work. The atd service must run to execute it.|Optional at package and atd service.||Intermediate
`)
group('Environment',shell,`
env -i printenv|Observe a command with an empty environment.|-i starts printenv without inherited variables.|Normally no variables are printed. Your own shell stays intact.|Ordinary env can reveal secrets. Avoid sharing its output.|${gnu}||Intermediate
export COURSE=linux|Pass a setting to child programs.|Bash marks COURSE for inheritance by future processes.|Usually silent. Check with printenv COURSE.|Avoid spaces around the equals sign. This lasts only in this session.
printenv HOME|Find the configured home folder.|Request only the HOME variable from the program environment.|A directory path normally appears.|Names are case sensitive. An unset variable gives no result.|${gnu}
source /dev/null|Learn how settings can change the current shell.|Read commands into the current shell from an empty Linux device file.|Nothing runs because this source is empty.|A real script could change your session. Never source unreviewed files.|||Intermediate
`)
group('Documentation','man-db and locally installed manual pages.',`
man ls|Read a command manual.|The viewer finds the manual page named ls.|Look under OPTIONS for flags.|Press q to close. Minimal systems may omit manuals.
info coreutils|Browse GNU utility documentation.|Open the locally installed Coreutils guide.|Linked topics lead to related operations.|Press q to exit. The documentation package may be separate.|GNU Texinfo reader and Coreutils info files.|https://www.gnu.org/software/texinfo/manual/info/html_node/index.html
help cd|Read Bash’s own instructions.|Ask Bash for builtin help on cd.|Usage describes directory arguments.|For external tools try man instead.|${shell}
apropos directory|Discover a command from a task.|Search indexed manual descriptions for directory.|Names and short summaries appear.|A missing index may hide installed tools.
`)
group('Hardware',util,`
lscpu|Understand the processor layout.|Read processor details exposed by Linux.|Logical processors may outnumber physical cores.|Virtual machines can show only assigned resources.
lspci|Identify internal devices.|Read devices on the PCI connection system.|Entries may identify graphics and network devices.|A listed device need not have a working driver.|Optional pciutils package.|lspci.8
lsusb|Identify connected accessories.|List Universal Serial Bus devices visible to Linux.|Names or manufacturer numbers identify devices.|Virtual machines may hide devices attached to the host.|Optional usbutils package.|lsusb.8
dmidecode --help|Learn how to inspect firmware descriptions.|Help lists options for reading hardware tables without accessing them.|Usage explains table selection.|Real reports may need privileges and contain serial numbers. Keep them private.|Optional dmidecode package.|dmidecode.8|Specialist
`)
group('Editors','',`
nano notes.txt|Edit plain text using shortcuts shown on screen.|Open a file buffer. Ctrl+O writes after confirmation.|The bottom row shows keyboard shortcuts.|Ctrl+X exits. Decline saving unwanted edits.|Optional GNU nano editor.|https://www.nano-editor.org/docs.php
vim -R notes.txt|Review a file in Vim.|-R opens with read-only mode enabled.|Press Escape to return to command mode.|Type :q then Enter to leave. Read-only mode is not a security boundary.|Optional Vim package.
vi notes.txt|Read a file in a traditional editor.|Start in command mode. Press i to insert text.|Text appears in an editing buffer before saving.|Escape then :q and Enter closes an unchanged buffer.|POSIX editor interface, often supplied by Vim.|https://pubs.opengroup.org/onlinepubs/9699919799/utilities/vi.html
`)
group('Remote access','OpenSSH client · openssh-client on Debian, openssh-clients on Fedora.',`
ssh -V|Check Secure Shell availability.|Uppercase -V reports the installed client without contacting a host.|The client version may appear on the error output stream.|Real connections require permission and a verified server identity.||https://man.openbsd.org/ssh.1|Intermediate
scp -p notes.txt copy.txt|Practise secure copy argument order locally.|Source comes first. With no remote host this copy is local. -p requests preservation of modes and timestamps.|Look for copy.txt. There was no network transfer.|Use a new destination. Existing files may be overwritten.||https://man.openbsd.org/scp.1|Intermediate
sftp -h|Inspect Secure File Transfer Protocol client usage.|OpenSSH prints syntax for this unsupported help option without connecting.|Usage text and a nonzero status are expected for this example.|For a successful manual lookup use man sftp. Real transfers need permission.||https://man.openbsd.org/sftp.1|Intermediate
rsync -avn practice/ backup/|Preview folder synchronization locally.|-a preserves structure, -v gives detail and -n prevents writes.|The plan lists proposed changes, not copied files.|A trailing slash selects folder contents. Review both paths carefully.|Optional rsync package.|https://download.samba.org/pub/rsync/rsync.1.html|Intermediate
`)

for(const line of `
Ubuntu|apt show tree|Debian, Ubuntu and Linux Mint · APT|Read version and dependency details.|show reads local package records.|Depends lists required packages.|Old lists may hide newer releases.|https://manpages.debian.org/unstable/apt/apt.8.en.html
Ubuntu|dpkg -s bash|Debian package tools on Debian, Ubuntu and Mint|Check whether Bash is installed.|-s queries the local package database.|Status and Version describe the installed copy.|Use apt show for available versions.|https://manpages.debian.org/stable/dpkg/dpkg.1.en.html
Fedora|dnf info bash|Fedora and modern RHEL · DNF|Compare installed and available versions.|info reads configured software sources and local records.|Look for version and repository fields.|Unavailable sources may prevent refreshing details.|https://dnf5.readthedocs.io/en/latest/dnf5.8.html
Fedora|yum info bash|Older RHEL systems · yum can be a DNF compatibility command|Understand older installation guides.|info asks configured sources about Bash.|Package details reveal the version.|Use dnf on current systems if yum is absent.|https://dnf.readthedocs.io/en/latest/command_ref.html
Fedora|rpm -q bash|RPM tools on Fedora, RHEL and openSUSE|Identify an installed package.|-q queries local records.|The package name normally includes version and architecture.|Use the distribution manager to resolve missing dependencies.|https://rpm.org/docs/latest/man/rpm.8
Arch|pacman -Si bash|Arch Linux · pacman|Read repository information.|-S selects synchronized sources and i asks for information.|The record includes dependencies and version.|Local records can age. Avoid partial upgrades on Arch.|https://man.archlinux.org/man/pacman.8.en
Other Linux|zypper search bash|openSUSE · Zypper|Discover available shell packages.|search compares names in configured sources.|A list shows matching packages and repositories.|Check enabled sources if none appear.|https://en.opensuse.org/Zypper
Other Linux|apk search bash|Alpine Linux · apk-tools|Find packages on a small Linux installation.|search examines package indexes.|Names may include related tools.|Alpine commonly starts in ash. Bash can be optional.|https://wiki.alpinelinux.org/wiki/Alpine_Package_Keeper
Other Linux|flatpak search gimp|Flatpak project · optional Linux application manager|Find a desktop image editor.|Search app information from configured remote catalogues.|Application identifiers distinguish similar names.|Check configured remotes and publisher trust.|https://docs.flatpak.org/en/latest/using-flatpak.html
Other Linux|snap find gimp|Canonical Snap tools · snapd service required|Search for packaged applications.|find asks the Snap store for matches.|Names and publishers distinguish results.|Check service availability and publisher before installation.|https://snapcraft.io/docs/tutorials/get-started/
Windows packages|winget show --id Git.Git -e|Microsoft WinGet via App Installer · Windows|Inspect a specific Git package.|--id selects an identifier and -e requires exact matching.|Details include publisher and available installer information.|Check the configured source if no match appears.|https://learn.microsoft.com/en-us/windows/package-manager/winget/show
Windows packages|choco info git|Chocolatey CLI · separate Windows installation|Review a package before trusting it.|info queries configured sources.|Description and version help identify the package.|Review package scripts before installing.|https://docs.chocolatey.org/en-us/choco/commands/info/
Windows packages|scoop info git|Scoop · optional Windows tool usually installed via PowerShell|Check an application description.|info reads package definitions from catalogues called buckets.|Version and source describe the app.|Check whether the relevant bucket is present.|https://github.com/ScoopInstaller/Scoop/wiki/Commands
Homebrew|brew info tree|Homebrew project · optional on macOS and Linux|Check the recipe for installing tree.|info reads the recipe called a formula.|Details include availability and installation state.|Check the shell search path if brew cannot be found.|https://docs.brew.sh/Manpage.html
`.trim().split('\n')){
 const [tool,example,origin,why,how,result,fix,url]=line.split('|')
 entries.push({tool,example,origin,why,how,result,fix,url,category:'System packages',level:'Intermediate'})
}
