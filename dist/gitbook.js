export const entries=`
git init|Start tracking this folder.|Create hidden .git storage for history and settings. Existing files stay untracked.|A new repository has no saved snapshot yet.|Check the current folder first to avoid nesting projects.
git clone https://github.com/octocat/Hello-World.git|Get a working copy of an existing public project.|Copy its history, remember the address as origin and usually check out its default branch.|A new folder contains the selected version.|Use a new destination. Inspect downloaded code before running it.
git status|Separate saved, staged and unsaved work.|Compare the last commit, the index of selected changes and files on disk.|Staged changes will enter the next commit. Untracked files will not.|Check your folder if Git cannot find a repository.
git add notes.txt|Choose one file for the next snapshot.|Store its current content and point the staging area at it. Later edits need another add.|Usually silent. Check git status.|Review for passwords before staging.
git commit -m "Write notes"|Record a named point you can return to.|Build a snapshot from the index. Link it to its parent and advance the branch. -m supplies the message.|A short identifier names the commit. No upload occurs.|If nothing was recorded, check staged changes and author settings.
git push origin main|Share local commits with a server.|Send missing objects and request that the remote main branch advance.|A branch update or a refusal appears.|A rejection may protect someone else’s work. Fetch and review first.
git fetch origin|See a teammate’s new work without changing files.|Download missing history and update remote-tracking names such as origin/main.|The local main branch need not move.|Check the remote name and your permission.
git pull --ff-only|Bring a branch up to date without creating a merge commit.|Fetch then advance only if the new history continues yours or no update is needed.|Files can update. Diverging work causes a refusal.|Inspect the two histories before choosing a merge or rebase.
git merge study|Combine another branch with your current one.|Advance directly when possible. Otherwise compare both tips with their shared ancestor and combine edits.|A merge commit can have two parents.|If both changed one line, decide which version to keep before staging the resolution.
git rebase main|Place unshared work on a newer starting point.|Replay the current branch’s own changes on top of main, usually creating new commit identities.|History looks linear. The old identities can still appear in the local movement log.|Avoid rewriting published work others rely on. Review conflicts before continuing.
git stash push -m "pause"|Set aside unfinished tracked work.|Save a local entry and normally restore tracked files and staging to the last commit.|The working area becomes cleaner. New untracked files normally stay.|A stash is local. Check git stash list before depending on it.
git reset -- notes.txt|Unstage one file without losing its edits.|The path after -- tells Git which index entry to restore from the current commit.|The edited file stays on disk.|Other reset forms can discard work. Verify the exact options.
git revert HEAD|Undo a shared change while preserving the record.|Create a new commit applying the inverse of the current tip. HEAD names your current position.|Both the old change and the reversal remain visible.|Start with clean work and inspect conflicts. Merge commits require special handling.
git reflog|Find where your local history pointed earlier.|Read the local log of movements of HEAD or another reference.|Earlier commit identifiers can help locate work.|Entries expire and are not shared backups.
git branch study|Name another line of work.|Create a pointer named study at the current commit without switching.|git branch shows which line is active.|Make a first commit and choose an unused name.
git switch study|Continue on the study branch.|Move HEAD to the branch and update the files to its saved state where safe.|The active branch becomes study.|Save overlapping edits first.
git checkout main|Return to an existing branch with the older combined command.|Select main and update the working copy. This command can also restore paths with other arguments.|Read the current branch with git status.|Prefer switch for branches. Restoring paths can discard edits.
git diff|Inspect work before staging it.|Compare working files with the staging area. Use --staged to compare the index with the last commit.|Added lines have plus signs. Removed lines have minus signs.|Untracked files usually do not appear.
git log --oneline|Read the history behind the current version.|Walk backwards through parent links. --oneline shortens the display.|Each line shows a short identifier and title.|If a change is absent, check which branch you selected.
git tag v1.0|Name a specific version.|Create a local lightweight reference at the current point.|The tag remains there when the branch moves.|Tags are not automatically GitHub releases.
git remote -v|Check where changes could go.|Read configured addresses for fetching and pushing. -v includes details.|No rows means no remote is configured.|Do not post private addresses or embedded secrets.
gh pr list|Check proposed changes on GitHub.|GitHub CLI requests open pull requests for the project with your authorized account.|Each row identifies a request and author.|Check login and repository permissions. Never paste account tokens here.
gh run list|Inspect automated checks.|GitHub Actions runs jobs defined by workflow files on events such as a push. The client requests recent runs.|A failed job means the workflow needs investigation.|Inspect logs privately and check which commit ran.
`.trim().split('\n').map(s=>{
const [example,why,how,result,fix]=s.split('|'),[tool,sub]=example.split(' ')
return {tool:'Git',category:tool==='gh'?'GitHub':'Version control',example,why,how,result,fix,level:/reset|reflog|revert|rebase/.test(sub)?'Advanced':'Beginner',origin:tool==='gh'?'Install GitHub CLI separately and sign in.':'Install Git for your operating system. Use Bash, CMD or PowerShell inside your project.',url:tool==='gh'?'https://cli.github.com/manual/gh_'+sub+'_list':'https://git-scm.com/docs/git-'+sub}
})
// Branch diagrams use symbolic commits A, B, C. Each row is an independent example.
export const gitView=Object.fromEntries(`
init|Folder with notes|Hidden repository created • history empty
clone|Server main A → B|Server unchanged • local main A → B • origin/main B
status|Working v3 • index v2 • saved v1|Reports staged and unstaged edits • files unchanged
add|Working v3 • index v2 • saved v1|Working v3 • index v3 • saved v1
commit|Index v2 • main A|Index v2 • main A → B containing v2
push|Local main A → B • server A|Local and server main A → B
fetch|Server A → B • local A • origin/main A|Local A • origin/main updated to B
pull|Server A → B • local A|Local A → B • files now from B
merge|main A → B • study A → C|main A → B → M • M also has parent C • study stays at C
rebase|main A → B • study A → C|main A → B • study A → B → C′ • new identity for replayed change
stash|Working v2 • index v1 • saved v1|Working v1 • index v1 • stash contains edit v2
reset|Working v3 • index v2 • saved v1|Working v3 • index v1 • saved v1
revert|A → B • B added a line|A → B → C • C removes that line
reflog|HEAD moved from B to C|Movement log shows C and earlier B • history unchanged
branch|main B selected|main B still selected • new study B
switch|main B selected • study C|study C selected • clean files follow C
checkout|study C selected • main B|main B selected • clean files follow B
diff|Working v3 • index v2|Display edits from v2 to v3 • no change to files
log|HEAD on C with parents back to A|Show C, B, A • no change to files
tag|main B|v1.0 points to B • main still B
remote|origin configured|Display fetch and push destinations • no network request
pr|Review proposed for study|Display open requests • no merge
run|A workflow ran on B|Display recorded status • no new job
`.trim().split('\n').map(s=>{let [k,...v]=s.split('|');return[k,v]}))
