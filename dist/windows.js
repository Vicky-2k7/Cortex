export const entries=[]
const root='https://learn.microsoft.com/en-us/'
function add(tool,category,data){
for(const line of data.trim().split('\n')){
 const [rank,example,why,how,result,fix,ref,alias]=line.split('~')
 const name=alias||example.split(' ')[0]
 let origin,url
 if(tool==='CMD'){
 origin='Windows Command Prompt • '+('cd dir copy move del ren mkdir rmdir ver set path type cls echo if for'.split(' ').includes(name)?'built into cmd.exe':'separate Windows utility')
 url=root+(name==='DISM'?'windows-hardware/manufacture/desktop/what-is-dism?view=windows-11':'windows-server/administration/windows-commands/'+(ref||name.toLowerCase()))
 }else if(tool==='PowerShell'){
 const [mod,topic]=ref.split('/')
 const pkg={m:'microsoft.powershell.management',c:'microsoft.powershell.core',u:'microsoft.powershell.utility',s:'microsoft.powershell.security',g:'powershellget',n:'nettcpip'}[mod]
 origin='Windows PowerShell 5.1 • '+({g:'PowerShellGet module required',n:'Windows NetTCPIP module required'}[mod]||'included with Windows')
 url=root+'powershell/module/'+pkg+'/'+(topic?'about/'+topic:name.toLowerCase())+'?view='+({g:'powershellget-2.x',n:'windowsserver2025-ps'}[mod]||'powershell-5.1')
 }else{
 origin='Microsoft Windows Subsystem for Linux • use current wsl.exe in Windows CMD or PowerShell. Inside Linux, pwd and ls are Linux commands.'
 url=root+'windows/wsl/'+(ref||'basic-commands')
 }
 if(!fix||!why||!how||!result)throw Error(line)
 entries.push({tool,category,example,name,why,how,result,fix,url,origin,level:['Beginner','Intermediate','Advanced','Specialist'][rank]})
}}
add('CMD','Navigation',`
0~cd~Check where file names are resolved.~Change directory with no destination reads the current location.~A drive and folder path appear.~Use cd .. to go up a folder or cd /d to change drive and folder.
0~dir~See files and folders.~Directory listing reads names from the current folder.~Folders have a DIR marker. Files show sizes.~Try dir /a for hidden items.
0~tree /f~See how folders nest.~Walk down the current folder. /f includes file names.~Indented branches show which items belong together.~Start in a small folder to limit output.
0~cls~Clear a cluttered window.~Clear screen repaints the display.~The prompt remains ready for input.~This does not securely erase history.
0~where cmd.exe~Find an installed program.~Search the current folder and PATH, a list of program locations.~One or more paths identify matching files.~Built-ins like cd have no separate file.
0~help dir~Learn directory listing options.~Ask CMD for its local dir reference.~Usage and optional switches appear.~Try /? for tools without a help entry.
`)
add('CMD','Files',`
0~type notes.txt~Read text without an editor.~Send the file contents to the normal output stream.~Lines appear in file order.~Check dir if the file is missing.
0~copy /-y notes.txt backup.txt~Save a second copy.~Source comes first. /-y asks before replacing the destination.~A count shows how many files were copied.~Decline overwriting until you inspect the target.
1~move /-y backup.txt archive~Relocate a backup.~The last argument names the target. /-y asks before replacement.~The old path disappears after success.~Create archive first or the file can be renamed.
1~ren backup.txt draft.txt~Change a name in place.~Rename takes the old name then the new one.~Usually silent. Check dir for draft.txt.~Use move to change folders.~rename
0~mkdir archive~Create a folder for older files.~Make directory adds archive beneath the current location.~Usually silent. dir shows the folder.~An existing name can block creation.
1~rmdir /?~Learn to remove empty folders.~Help only. rmdir takes a folder path. /s includes its contents.~Usage appears without changes.~Avoid recursive deletion on real work.
1~del /?~Understand file deletion.~Help only. del takes file names. /p asks before deletion.~No files change. A usage guide appears.~Real deletion normally bypasses the Recycle Bin.
1~findstr /i rain notes.txt~Find lines about rain.~Check each line. /i ignores letter case.~Only matching lines appear.~Use type to distinguish a missing file from no matches.
`)
add('CMD','System',`
0~hostname~Identify this machine.~Read its assigned network name.~One computer name appears.~Use whoami for account identity instead.
0~ver~Read the Windows version.~CMD reports system version and build.~Numbers identify the operating system release.~For edition details use systeminfo.
1~systeminfo~Check Windows edition and installed memory.~Collect system and device properties.~Labelled fields describe this computer.~Redact identifiers before sharing.
0~whoami~Identify the active user.~Read the account attached to this process.~An account name appears.~Identity alone does not confirm administrator rights.
1~tasklist~See running programs.~List processes, each identified by a process ID or PID.~Rows show names, IDs and memory use.~Names can repeat and IDs change.
2~taskkill /?~Understand stopping stuck programs.~Help only. /PID selects one instance. /IM matches names.~No process stops. Syntax appears.~Forced termination can lose unsaved work.
`)
add('CMD','Networking',`
0~ipconfig~Check local network settings.~Internet Protocol configuration reads address settings for adapters.~Look for an address and gateway, the route out.~Check the active adapter. An address alone does not establish internet access.
0~ping -n 1 127.0.0.1~Test whether this computer can answer itself.~Send one echo request to the local loopback address.~A reply includes elapsed time.~The result does not test the internet.
1~tracert 127.0.0.1~Learn about travel steps called hops.~Trace route increases permitted packet travel distance. This destination is local.~Expect a short route with no external router.~A star means no reply, not necessarily failure.
1~netstat -s~Read local network activity totals.~Network statistics groups counters by communication protocol with -s.~Counts show traffic over time.~Compare readings before interpreting speed.
1~nslookup example.com~Look up an internet name.~Query the configured Domain Name System service about the example domain.~One name may have several addresses.~For a timeout check connectivity and spelling.
`)
add('CMD','Storage and repair',`
2~chkdsk /?~Understand drive checks.~Check disk inspects file organization. /? requests help. /f requests repairs.~No repair runs. Options appear.~Back up before real repairs.
3~diskpart /?~Recognize the disk partition manager.~DiskPart manages storage areas. /? requests help only.~Usage appears. No partitions change.~Selecting the wrong disk can destroy data.
2~sfc /verifyonly~Check protected Windows files.~System File Checker compares files with expected versions without repair.~The report states whether integrity problems were found.~Usually needs administrator rights. A failed scan alone does not prove damage.
3~DISM /?~Learn about system maintenance.~Deployment Image Servicing and Management services installed or packaged Windows systems. /? requests help.~A guide appears without modification.~Verify the Windows version and backup before repairs.
`)
add('CMD','Environment and permissions',`
0~set TEMP~Find the temporary folder.~Show session variables starting with TEMP.~A name and folder path appear.~Avoid sharing all variables. Some hold secrets.~set_1
1~setx /?~Learn about persistent settings.~Help only. setx writes values for future sessions, while set changes this session.~Usage appears without changing settings.~Avoid rewriting PATH with setx. Long values can be truncated.
1~path~Understand program lookup.~Without arguments read the PATH variable.~Semicolons separate directories in search order.~Use where to check matches. Avoid untrusted folders.
2~icacls notes.txt~Inspect file permissions.~Read access rules for accounts and groups.~R means read and F means full control.~Check spelling or ask the owner if access fails.
3~takeown /?~Distinguish ownership from access.~Help only. Ownership affects who controls permissions without granting every access right.~Syntax appears. Ownership stays unchanged.~Changing ownership can disrupt protected files.
`)
add('CMD','Batch scripting',`
0~echo Hello~Show a message in a saved CMD script.~Send the following words to standard output.~Hello appears on a line.~Avoid printing secrets.
1~if exist notes.txt echo Found~Act only when a file exists.~Test a relative path before running echo.~Found appears only when present.~Check cd for the current location.
1~for %i in (red blue) do echo %i~Repeat work over a list.~At the prompt each word goes into %i in turn.~Expect red then blue on separate lines.~In a saved .bat script use %%i instead.
`)
add('PowerShell','Discovery and pipelines',`
0~Get-Help Get-Process~Learn a command without running it.~A cmdlet is a PowerShell command. Its verb names the action and noun names the target.~A guide describes the requested cmdlet and syntax.~If local help is incomplete use Microsoft Learn.~c
0~Get-Command Get-Process~Identify which command PowerShell will use.~Look up the name among loaded and discoverable tools.~Command type and source show where it comes from.~Check spelling and installed modules if missing.~c
1~Get-Process | Get-Member~Find what a process object contains.~The pipe passes structured records with named properties instead of rows of display text.~Look for properties like Id and ProcessName.~Native programs often emit text without these properties.~u~Get-Member
1~Get-Process | Select-Object -First 3 -Property Id,ProcessName~Show just three process records.~Take the first three objects and retain two fields each.~A small table shows IDs and names.~Use Get-Member to check available fields.~u~Select-Object
1~Get-Process | Sort-Object -Property CPU~Compare CPU time used by processes.~Sort by the numeric CPU property from low to high.~The last entries often have the most accumulated processor time.~This is time used, not current load. Some fields can be unavailable.~u~Sort-Object
1~Get-Service | Where-Object Status -eq Running~Keep only running background services.~The pipe delivers objects. -eq tests the Status field for equality.~Only records marked Running pass through.~Check the field name with Get-Member.~c~Where-Object
`)
add('PowerShell','Files',`
0~Get-Location~Check your current location.~Ask PowerShell for its active working position.~A path appears, usually a folder.~Other locations such as the registry have different rules.~m
0~Get-ChildItem~List items here.~Read immediate children as objects with properties such as Name.~A folder displays files and directories.~Use -Force for hidden entries. Permissions still apply.~m
0~Set-Location ..~Navigate up one level.~Two dots mean the parent folder.~The prompt may change without printing a message.~Use Get-Location to confirm.~m
0~Get-Content notes.txt~Read a text file.~Return one string of text for each line.~The file appears line by line.~Try -LiteralPath for names with brackets.~m
1~Copy-Item notes.txt backup.txt -WhatIf~Preview a backup.~Source comes before destination. -WhatIf describes the action without copying.~A proposed copy appears.~Check the destination to avoid replacing work.~m
1~Move-Item notes.txt archive -WhatIf~Preview moving a note.~The final path is the destination. -WhatIf leaves the source intact.~A proposed move appears.~Verify archive is an existing folder first.~m
1~Remove-Item notes.txt -WhatIf~Preview a removal safely.~The cmdlet identifies the target. -WhatIf prevents deletion.~A proposed removal appears.~Keep the preview flag. Real removal may bypass the Recycle Bin.~m
1~New-Item -ItemType Directory -Path archive -WhatIf~Preview creating a folder.~ItemType selects a directory and Path names it.~The plan appears. No folder is created.~Use Get-ChildItem to check for an existing name.~m
1~Rename-Item notes.txt draft.txt -WhatIf~Preview a new name.~The second argument replaces the old name in the proposed operation.~A description appears. The file keeps its name.~Use Move-Item to change folders.~m
0~Clear-Host~Refresh a crowded console.~The shell asks the host window to clear its display.~A fresh prompt appears.~This does not erase command history.~c
`)
add('PowerShell','Administration',`
0~Get-Process~Identify running program instances.~Ask Windows for process objects.~Rows can include ID, memory and name.~Some details require permissions. Names can repeat.~m
1~Stop-Process -Id $PID -WhatIf~Learn to target one process safely.~$PID is this PowerShell process number. -WhatIf prevents stopping it.~A description shows the target.~Keep -WhatIf or you could close your own session.~m
1~Get-Service~Inspect services that run tasks in the background.~Query the Windows service manager.~Running or Stopped appears beside each service.~A stopped service may start only on demand.~m
1~Get-NetIPConfiguration~Check the computer’s network setup.~Read adapter configuration as structured records.~Look for the address and default gateway.~Check the Windows NetTCPIP module if unavailable.~n
1~Get-Module -ListAvailable~Find collections of related commands.~Search module locations for installed modules, including unloaded ones.~Names and versions appear.~Without this switch you normally see loaded modules only.~c
1~Find-Module -Name Pester~Look for a testing toolkit.~PowerShellGet searches registered package sources for this module name.~A match shows version and source without installation.~Requires network access. Verify publishers before installing.~g
2~Get-ExecutionPolicy -List~Understand why Windows may block scripts.~Read script execution policies for several settings scopes.~Rows show configured or undefined values.~Managed policy can override local settings. Review scripts and follow administrator guidance.~s
2~Get-PSSession~Identify reusable remote connections.~Read session objects that this shell knows about. A remote session lets an authorized user work on another machine.~An empty result can mean no sessions are open.~Use only approved machines and accounts.~c
`)
add('PowerShell','Scripting',`
1~$count = 2~Keep a number for another step.~The dollar sign names a variable. Assignment stores the integer 2.~Normally silent. Enter $count to read it.~Quoted digits are text. Their addition may join strings.~c/about_variables~Variables
1~Write-Output "Hello"~Send text to another step in a script.~PowerShell passes a string object down the pipeline. A .ps1 file can store these commands.~With no receiver Hello appears on screen.~Avoid printing private values in logs.~u
2~try { Get-Content notes.txt -ErrorAction Stop } catch { "Check the path" }~Handle a failed file read.~Stop turns a reported read error into an exception that transfers control to catch.~Expect file text or the recovery message.~Check access as well as spelling. A missing file is only one possible cause.~c/about_try_catch_finally~try / catch
`)
add('WSL','Windows and Linux',`
0~wsl --help~Check available Windows Subsystem for Linux commands.~Ask the installed Windows launcher for its supported switches.~A syntax guide appears.~Older Windows builds may lack newer switches.~~wsl --help
1~wsl --install~Set up Linux alongside Windows.~On a supported fresh system this enables required components and normally installs Ubuntu.~Installation progress may lead to a restart and Linux account setup.~Initial setup normally requires administrator approval. Check existing installations first.~install~wsl --install
0~wsl --list~Find your installed Linux distributions.~A distribution is a packaged Linux environment. Read names registered for this Windows user.~Installed names appear, or a notice that none exist.~Use --list --online for available downloads.~~wsl --list
0~wsl --list --online~Choose a distribution before installation.~Ask for the available distribution catalogue.~Names identify install choices, not installed systems.~Check connectivity if the list cannot load.~~wsl --list --online
0~wsl --list --verbose~Check each installed system’s running state.~Verbose adds state and WSL generation to the list.~Version 1 translates system requests. Version 2 runs a Linux kernel inside a lightweight virtual machine.~This number is not the Linux distribution release.~compare-versions~wsl --list --verbose
0~wsl --status~Inspect default settings.~Read the launcher’s current defaults.~Fields can include the default distribution and generation.~Use --list --verbose for each individual distribution.~~wsl --status
0~wsl --version~Check installed WSL component versions.~Query software release numbers for WSL and supporting parts.~Several version numbers may appear.~An unknown option may indicate an older built-in WSL.~~wsl --version
1~wsl --update~Get WSL maintenance updates.~Ask Windows to update the WSL software, separate from packages inside Linux.~An update or current-version message may appear.~Check network access and update policy. This does not update Ubuntu apps.~~wsl --update
1~wsl --distribution Ubuntu --exec pwd~Ask Linux to display its working directory.~Windows selects Ubuntu and passes pwd to Linux without starting the usual shell.~A Linux path may begin with /mnt/c when launched from a Windows drive.~Use the exact installed name from --list.~~wsl --distribution
2~wsl --shutdown~Understand stopping the entire WSL environment.~This ends all running distributions and the WSL 2 virtual machine.~Often silent. Check states with --list --verbose.~Save all work first. This can interrupt Docker and Linux jobs.~~wsl --shutdown
1~wsl --set-default LabDistro~Choose what plain wsl opens.~Set an installed distribution as the starting choice.~Check the default marker in --list.~LabDistro is fictitious. Only registered names work.~~wsl --set-default
2~wsl --set-version LabDistro 2~Understand moving an existing distribution to WSL 2.~The name selects a distribution and 2 selects the virtualized Linux kernel.~A real conversion can take time. LabDistro is fictional.~Back up first. WSL 2 requires virtualization support.~~wsl --set-version
2~wsl --export LabDistro lab.tar~Understand creating a portable snapshot.~The distribution name comes first and the output archive second.~A real export writes files into a tar archive. LabDistro is fictitious.~Protect the archive. It can include private files and secrets.~~wsl --export
2~wsl --import LabCopy ./LabCopy lab.tar~Learn how to restore an exported distribution.~Supply a new name, Windows storage location and trusted archive in that order.~For a valid archive a new entry appears in --list.~Use an unused name and folder with sufficient space.~~wsl --import
2~wsl --terminate LabDistro~Stop just one Linux environment.~Target one distribution by name instead of shutting down all WSL instances.~A real target changes to Stopped. LabDistro is fictitious.~Save all work inside that distribution first.~~wsl --terminate
3~wsl --help | findstr /i unregister~Recognize permanent removal without performing it.~This CMD example filters help text. Actual wsl --unregister followed by a distribution name permanently removes that registration and its data.~Only matching help lines appear. No Linux system is removed.~Never unregister a distribution to restart it. Verify backups before any removal.~~wsl --unregister
`)

