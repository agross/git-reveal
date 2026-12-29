---
theme: none
math: false
title: Git
author: Alexander Groß
aspectRatio: 4/3
canvasWidth: 1024
colorSchema: light
fonts:
  sans: Lato
  custom: News Cycle
  weights: '400,700'
  italic: true
browserExporter: true
favicon: /media/favicon.ico
defaults:
  layout: git
transition: slide-left
selectable: true
drawings:
  persist: false
---

<div class="cross-fade fade-4">
  <img alt="Git logo" src="/images/git-logo.svg" style="width: 60%" />
  <img alt="xkcd" src="https://imgs.xkcd.com/comics/git.png" />
  <a
    href="https://twitter.com/mikehostetler/status/784101927260917760?s=09"
    target="_blank"
  >
    <img alt="Git search volume" src="/images/search-volume.png" />
  </a>
  <a
    href="https://www.reddit.com/r/ProgrammerHumor/comments/g8rz5s/the_total_miss/"
    target="_blank"
  >
    <img
      alt="A person trying to put a fire out with gasoline"
      src="https://i.redd.it/qd0ht1mqv9v41.jpg"
    />
  </a>
</div>

### Commit often, perfect later, publish once

---
class: dark-slide
title: "Subversion logo"
---

![Subversion logo](/images/subversion-logo.svg)

---
class: dark-slide
title: "Centralized VCS"
---

![Centralized VCS](/images/centralized-vcs.svg)

---
title: "Distributed VCS"
---

<img alt="Distributed VCS" src="/images/distributed-vcs.svg" style="max-width: 70%" />

---
class: fry
title: "Why git?"
---

<div />

---
nested: true
---

# Why git?

- Everything is **local**
- **Fast**, works offline
- Based on **simple rules**
- Branching and merging is rather **easy**
- Very **flexible** regarding workflows
- **Corrections** are possible
- Good **<a href="https://git-scm.com/docs" target="_blank">documentation</a>**,
  lots of articles and <a href="https://stackoverflow.com/questions/tagged/git" target="_blank">Q&amp;A</a> online
- Available on **all platforms**

---

# Hello, git

<blockquote>
  A completely ignorant, childish person with no manners.
  <footer>
    <cite>
      — <a href="http://www.urbandictionary.com/define.php?term=Git" target="_blank">
        Urban Dictionary
      </a>
    </cite>
  </footer>
</blockquote>

---
nested: true
title: "$ /dont-panic/"
---

<pre>$ /dont-panic/</pre>

---
nested: true
title: Git command help
---

<pre>$ git &lt;verb&gt;</pre>

<pre>$ git help &lt;verb&gt;
$ git &lt;verb&gt; --help</pre>

---
nested: true
title: "$ git init"
---

<pre>$ git init
Initialized empty Git repository in /scratch/.git/

$ echo hello, world &gt; hello.txt

$ git add hello.txt

$ git commit --message 'my first commit!'
[master (root-commit) deadbee] my first commit!
 1 file changed, 1 insertion(+)
 create mode 100644 hello.txt</pre>

---
nested: true
title: git show
---

<pre>$ git show
<span style="color: #BFBF00">commit deadbeef16165bb95a541321a7acf9cef9731c1d</span>
<span>Author: Alexander Groß &lt;agross@therightstuff.de&gt;
Date:   Sat Feb 6 12:41:24 2010 +0100

    my first commit!
</span>
<span style="color: #85b0fc">diff --git a/hello.txt b/hello.txt
new file mode 100644
index 0000000..4b5fa63
&#45;-- /dev/null
+++ b/hello.txt</span>
<span style="color: #1FAECD">@@ -0,0 +1 @@</span>
<span style="color: #00CC00">+hello, world</span></pre>

---
nested: true
---

## Content Lifecycle

![](/images/lifecycle.svg)

---
nested: true
---

## Staging Area = Power

<p>
  <a href="http://ndpsoftware.com/git-cheatsheet.html" target="_blank">
    <img src="/images/areas.svg" style="padding-left: 2em" />
  </a>
</p>

---
nested: true
---

## Take-aways

<ul>
  <li>
    Partial operations
    <pre
      class="badge"
      data-badge="git &lt; 2.23"
      data-badge-on="git &gt;= 2.23"
    >
$ git add --patch
$ git <span class="alt-off">reset HEAD</span><span class="alt-on">restore --staged</span> --patch
$ git <span class="alt-off">checkout</span><span class="alt-on">restore</span> --patch</pre>
  </li>
  <li>
    Temporarily ignore changes to tracked files
    <pre>$ git update-index --[no-]skip-worktree</pre>
  </li>
  <li>
    List ignored changes
    <pre>$ git ls-files -v | grep '^h'</pre>
  </li>
</ul>

---

# Branching

---
nested: true
---

## Simple history

![](/images/branching/1-simple-history.svg)

---
nested: true
title: Alternative names for master
---

<blockquote>
  <p dir="ltr" lang="en">
    Here are some better alternative names for the "master" branch
    in your source code repository:<br />
    <br />
    - bleeding-edge<br />
    - nevergreen<br />
    - works-on-my-machine<br />
    - happy-merging-XD<br />
    - there-be-real-users<br />
    - features-come-here-to-die<br />
    - (L°O°)L_|_|_
  </p>
  — Markus Tacker 🇳🇴 (@coderbyheart)
  <a href="https://twitter.com/coderbyheart/status/970959569781448705?ref_src=twsrc%5Etfw">
    March 6, 2018
  </a>
</blockquote>

---
nested: true
---

## The `HEAD` pointer

![](/images/branching/2-HEAD.svg)

---
nested: true
---

## Creating a branch

<pre>$ git branch topic [&lt;where&gt;]</pre>

(`<where>` defaults to `HEAD`)

![](/images/branching/3-create-branch.svg)

---
nested: true
---

## Current branch = where `HEAD` is

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> topic</pre>

![](/images/branching/4-switch-branch.svg)

---
nested: true
---

## A Shortcut

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout -b</span><span class="alt-on">switch -c</span> &lt;name&gt; [&lt;where&gt;]

==

$ git branch &lt;name&gt; [&lt;where&gt;] &amp;&amp; git <span class="alt-off">checkout</span><span class="alt-on">switch</span> &lt;name&gt;
</pre>

---
nested: true
---

## Advancing the `topic` branch

<pre>$ git commit -am "work on topic"</pre>

![](/images/branching/5-advance-topic.svg)

---
nested: true
---

## Rule #1

### The only branch that can change is the current branch.

---
nested: true
---

## Back to `master`

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> master</pre>

![](/images/branching/6-back-to-master.svg)

---
nested: true
---

## Rule #2

### When `HEAD`'s position changes your working copy will be updated.

Uncommitted changes will be attempted to be preserved.

---
nested: true
---

## Advancing the `master` branch

<pre>$ git commit -am "work on master"</pre>

![](/images/branching/7-advance-master.svg)

---
nested: true
---

## Detached `HEAD`

<img
  alt="The detached head of Marcus Aurelius on a mounting post"
  src="/media/Roman_-_Portrait_of_the_Emperor_Marcus_Aurelius_-_Walters_23215.jpg"
  style="object-fit: cover; width: 610px; aspect-ratio: 1"
/>

---
nested: true
---

## Detached `HEAD`

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch --detach</span> deadbeef
<span class="alt-off">Note: checking out 'deadbeef'.

You are in 'detached HEAD' state. You can look
around, make experimental changes and commit them…</span><span class="alt-on">HEAD is now at deadbeef</span></pre>

![HEAD points directly at a commit](/images/branching/8-detached-HEAD.svg)

You're on no branch when you `checkout` a SHA, tag or remote branch.

---
nested: true
---

## Restoring unreachable commits

<pre class="long-lines">$ git reflog
6bbd21d HEAD@{0}: commit (amend): JUG WIP
e7d4298 HEAD@{1}: commit: JUG WIP
71ab831 HEAD@{2}: checkout: moving from gh-pages to jug
71ab831 HEAD@{3}: commit: Support more than one fade
76cd1b0 HEAD@{4}: commit: Tabs -&gt; spaces

$ git fsck --unreachable | grep commit
unreachable commit 60c5758f209c63e5cc2d00f4c8e3ab8fc7037609
unreachable commit 6bc882d6491597250a2baa880e19f0759e1f585b
unreachable commit 74cfdec6a9ba5b3e70c7bd1128fc3347440539b8
unreachable commit b76bb1f752afaaedc1b21d35c75c3acdce3d46e5</pre>

---

# Making corrections

---
nested: true
---

## Modifying the last commit

<pre>$ git commit --amend -m 'C was bad'</pre>

![The HEAD commit was changed to derived commit](/images/rewriting/amend.svg)

---
nested: true
---

## Undoing recent commits

<pre>$ git reset --hard B

# Like a pro:
$ git reset --hard HEAD~</pre>

![A commit was removed from a branch](/images/rewriting/reset.svg)

---
nested: true
---

## Applying a negated commit

<pre>$ git revert [--no-commit] B</pre>

![Reverting adds a new commit](/images/rewriting/revert.svg)

---
nested: true
---

## <a href="https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History#_the_nuclear_option_filter_branch" target="_blank">Rewriting the whole graph 💣</a>

<ul>
  <li>
    Extracting libraries from projects
    <pre class="long-lines">$ git filter-branch --subdirectory-filter src/lib -- --all</pre>
  </li>
  <li>
    Ensuring no internal files are published when a project is open-sourced
    <pre class="long-lines">$ git filter-branch --index-filter 'git rm secret.txt' HEAD</pre>
  </li>
  <li>
    Converting Subversion repositories with <code>svn:externals</code>
    (there be <abbr style="text-decoration: none" title="dragons">🐉</abbr>)
    <pre class="long-lines">$ git <a
      href="https://github.com/agross/dotfiles/blob/840272f962c0377e6a6acd62fa42b4f51f5be8e1/git/bin/git-svn-clone-externals"
      target="_blank"
    >svn-clone-externals</a> svn://…</pre>
  </li>
</ul>

---
nested: true
---

## Rewriting parts of the graph

### 🔜

---
nested: true
class: wide-heading
---

## I'll tell my story <a href="https://twitter.com/dan_abramov/status/952572767584604160" target="_blank">after I heard yours</a>

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> <span class="highlight">topic</span>
$ git rebase master</pre>

![Rebasing rewrites commits to a new ancestor](/images/integration/diverged-history-rebase.svg)

Commits `C`, `D` and `E` are copied on top of `master` as `C'`, `D'` and `E'`.

---
nested: true
title: Non-linear vs. linear history
---

<p>
  <a href="https://twitter.com/matthewpskelton/status/575713627862339586" target="_blank">
    <img src="/media/115330193-947c3600-a161-11eb-9e2b-888fa04f7e34.png" />
  </a>
</p>

---
nested: true
---

## Complex Rebase

How to get rid of `C` when rebasing `client` on `master`?

![Rebase --onto example](/images/branching/rebase-onto-1.svg)

---
nested: true
---

## Complex Rebase

<pre>$ git rebase --onto master server client</pre>

![Rebase --onto example](/images/branching/rebase-onto-2.svg)

---
nested: true
---

## A Second Variant

<pre>$ git rebase --onto B server client</pre>

![](/images/branching/rebase-onto-3.svg)

---
nested: true
title: git rebase origin/master
---

<blockquote
  class="twitter-tweet"
  data-align="center"
  data-dnt="true"
  lang="en"
>
  <p dir="ltr" lang="en">
    $ git rebase origin/master
    <a href="http://t.co/pAHtrPrm84">pic.twitter.com/pAHtrPrm84</a>
  </p>
  — Alejandro AR (@kinduff)
  <a href="https://twitter.com/kinduff/status/556127056938151936">
    January 16, 2015
  </a>
</blockquote>

---
nested: true
title: Interactive rebase
---

<blockquote
  class="twitter-tweet"
  data-align="center"
  data-dnt="true"
  lang="en"
>
  <p dir="ltr" lang="en">
    git rebase -i ;)
    <a href="https://t.co/Qy2k7Q0EQJ">pic.twitter.com/Qy2k7Q0EQJ</a>
  </p>
  — nixCraft (@nixcraft)
  <a href="https://twitter.com/nixcraft/status/861233192300273664">
    May 7, 2017
  </a>
</blockquote>

---
nested: true
---

## <a href="https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History#_changing_multiple" target="_blank">Preparing for code review</a>

<pre>$ git rebase --interactive A</pre>

![](/images/rewriting/interactive-rebase.svg)

---

# Integration

<br />

Your options:

- <code><Link :to="47">git merge</Link></code> (<Link :to="50">2 variants</Link>)
- <code><Link :to="35">git rebase</Link></code>

---
nested: true
title: Visualizing a Git merge
---

<blockquote
  class="twitter-tweet"
  data-align="center"
  data-dnt="true"
  data-lang="en"
>
  <p dir="ltr" lang="en">
    Visualizing a "Git Merge"
    <a href="https://t.co/RQJ2AV7JRQ">pic.twitter.com/RQJ2AV7JRQ</a>
  </p>
  — David Rousset (@davrous)
  <a href="https://twitter.com/davrous/status/767013225426620417">
    August 20, 2016
  </a>
</blockquote>

---
nested: true
---

## Diverged History

![Graph with diverged branches](/images/integration/diverged-history.svg)

---
nested: true
---

## Recursive Merge

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> <span class="highlight">master</span>
$ git merge topic</pre>

![Graph with diverged branches that were merged](/images/integration/diverged-history-merge.svg)

<p>
  <strong>
    Recursive merge (~
    <a
      href="https://github.blog/2021-08-16-highlights-from-git-2-33/#merge-ort-a-new-merge-strategy"
      target="_blank"
    >ORT merge</a>
    since git 2.34):
  </strong>
  Integrates two diverged branches.
</p>

---
nested: true
---

## Undoing The Merge

<pre>$ git reset --hard <span class="highlight">F</span>

# Like a pro (covers <Link :to="47">recursive</Link> and <Link :to="50">ff merges</Link>):
$ git reset --hard <span class="highlight">@@{1}</span></pre>

![Graph with diverged branches](/images/integration/diverged-history.svg)

---
nested: true
---

## Linear History

![Graph with branches in linear relationship](/images/integration/linear-history.svg)

---
nested: true
---

## Fast-Forward Merge

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> <span class="highlight">master</span>
$ git merge topic</pre>

![Graph with 2 branches pointing at the same commit after merge](/images/integration/linear-history-merge.svg)

<strong>Fast-forward merge:</strong> The `master` pointer can be moved from `C` to `E`
without losing commits reachable from `master`.

---
nested: true
---

## Controlling `git merge` behavior

<pre>$ git merge --ff-only</pre>

Enforces a <strong>fast-forward merge</strong>, aborts if history is diverged.

<pre>$ git merge --no-ff</pre>

Enforces a <strong>recursive merge</strong>, even if a fast-forward merge would be possible.

---
nested: true
---

## Controlling `git merge` <a href="https://git-scm.com/docs/git-merge#_merge_strategies" target="_blank">recursive strategy</a>

<pre>$ git merge --strategy-option ours</pre>

Prefer <strong>our changes</strong> when encountering conflicts.

<pre>$ git merge -X theirs</pre>

Prefer <strong>their changes</strong> when encountering conflicts.

---
nested: true
---

## Squash merge 🍋

<pre>$ git merge --squash [--commit] topic</pre>

![Graph with diverged branches after squash merge](/images/integration/squash-merge.svg)

Merge `HEAD`'s and `topic`'s snapshot, create a new commit, but only assign `HEAD` as its parent.

---
nested: true
---

## Octopus merge 🐙

<pre>$ git merge perf css report</pre>

![Graph with diverged branches after octopus merge](/images/integration/octopus-merge.svg)

Integrate any number of non-conflicting branches with a single merge commit.

---
nested: true
---

## Cherry-pick 🍒

<pre>$ git cherry-pick [--no-commit] D</pre>

![Graph with diverged branches after cherry-picking commit D](/images/integration/cherry-pick.svg)

Apply a commit from somewhere else.

---
nested: true
---

## More options

<ul>
  <li>
    Make <code>obsolete</code>'s commits reachable, but keep tree as-is<br />
    (i.e. archive <code>obsolete</code>)
    <pre>$ git merge --strategy=ours obsolete</pre>
  </li>
  <li>
    Craft merge commit with <code>release</code>'s tree<br />
    (i.e. no file-based merging)
    <pre>$ git commit-tree release^{tree}
                  -m "Merge branch 'release'"
                  -p HEAD
                  -p release</pre>
  </li>
</ul>

---

# Branching Strategies

---
nested: true
---

## Branches Provide Isolation

![Graph with long-lived master and develop branches and short-lived topic branch](/images/branching-strategies/feature-branches.svg)

- <code><Link :to="47">git merge</Link></code> if you want to keep information about integrated branches
- <code><Link :to="36">git rebase</Link></code> if you do not care

---
nested: true
---

## <a href="https://www.endoflineblog.com/oneflow-a-git-branching-model-and-workflow" target="_blank">OneFlow</a> – Features

![OneFlow graph after rebase and merge of a feature branch](/media/feature-branch-rebase-and-merge-final.png)

---
nested: true
---

## <a href="https://www.endoflineblog.com/oneflow-a-git-branching-model-and-workflow" target="_blank">OneFlow</a> – Releases

![OneFlow graph after releaseing a stabilization branch](/media/release-branch-merge-final.png)

---
nested: true
---

## <a href="https://www.endoflineblog.com/oneflow-a-git-branching-model-and-workflow" target="_blank">OneFlow</a> – Hotfixes

![OneFlow graph after releaseing a hotfix](/media/hotfix-branch-merge-final.png)

---
nested: true
---

## <a href="http://nvie.com/posts/a-successful-git-branching-model/" target="_blank">git-flow</a>

<script setup>
import diagram from '/images/branching-strategies/gitflow.png'
</script>

<p>
  <a :href="diagram" target="_blank">
    <img :src="diagram" alt="gitflow" />
  </a>
</p>

---
nested: true
---

## <a href="http://datasift.github.io/gitflow/" target="_blank">HubFlow</a>

<script setup>
import diagram from '/images/branching-strategies/hubflow.png'
</script>

<p>
  <a :href="diagram" target="_blank">
    <img :src="diagram" alt="hubflow" />
  </a>
</p>

---
nested: true
---

## <a href="https://www.gerritcodereview.com/" target="_blank">Gerrit</a>

![Gerrit example](/media/gitgerrit-webinar-lm-20130126-series-2-final-workflow.png)

---

# Workflows

---
nested: true
title: Git aliases
---

<a href="https://twitter.com/lxztlr/status/986677050248519681" target="_blank">
  <pre>$ git config --global alias.pfusch 'push -f'</pre>
</a>

<blockquote
  class="twitter-tweet"
  data-align="center"
  data-dnt="true"
  lang="en"
>
  <p dir="ltr" lang="en">
    May the 4th be with you 😁
    <a href="https://t.co/TnOUaGeoyU">pic.twitter.com/TnOUaGeoyU</a>
  </p>
  — Jen Gentleman 🌺 (@JenMsft)
  <a href="https://twitter.com/JenMsft/status/992380382736601090?ref_src=twsrc%5Etfw">
    May 4, 2018
  </a>
</blockquote>

---
nested: true
---

## Centralized

![Centralized workflow](/images/workflow/centralized.svg)

---
nested: true
---

## Integration Manager

![Integration manager](/images/workflow/integration-manager.svg)

---
nested: true
---

## Benevolent Dictator

![Benevolent dictator](/images/workflow/benevolent-dictator.svg)

---
nested: true
---

## Ad-hoc

Server (9418/tcp)

<pre class="long-lines">$ git daemon --base-path=. --export-all --verbose
[4242] Ready to rumble</pre>

Client

<pre class="long-lines">$ git clone git://host/relative/path/to/repo/.git foo
Cloning into 'foo'...</pre>

<pre class="long-lines">$ git remote add <span class="highlight">hans</span> git://host/relative/path/to/repo/.git
$ git fetch <span class="highlight">hans</span>
remote: Counting objects: 42, done.
…
From git://host/relative/path/to/repo/.git
   e3205a5..0282413  master        -&gt; <span class="highlight">hans</span>/master</pre>

---

# Git Internals

---
nested: true
---

## Commit = Trees + Blobs

![A commit object has references to tree and blob objects](/images/internals/commit-objects-hello.svg)

---
nested: true
transition: none
---

## Commit = Trees + Blobs

![A commit object has references to tree and blob objects](/images/internals/commit-objects.svg)

---
nested: true
---

## Commit = Trees + Blobs

![A commit object has references to tree and blob objects](/images/internals/commit-objects-subdir.svg)

---
nested: true
---

## History = Linked Commits

![The history is a sequence of commits objects](/images/internals/commit-history.svg)

---
nested: true
---

## Pointers Everywhere

![Pointers reference individual commits](/images/internals/branch-and-history.svg)

---
nested: true
transition: none
---

## Pointers Everywhere

![Full data model (first commit)](/images/internals/data-model-1.svg)

---
nested: true
transition: none
---

## Pointers Everywhere

![Full data model (second commit)](/images/internals/data-model-2.svg)

---
nested: true
---

## Pointers Everywhere

![Full data model (third commit)](/images/internals/data-model-3.svg)

---
nested: true
---

## Delta Storage

![Delta storage](/images/internals/delta-storage.svg)

---
nested: true
---

## Snapshot Storage

![Snapshot storage](/images/internals/snapshot-storage.svg)

---

# Advanced Topics

---
nested: true
---

## Throw-Away Integration Branches

<ul>
  <li>Use temporary <code>pu</code> branches</li>
  <li>Do not base any work off of <code>pu</code></li>
  <li>
    Enable “Reuse recorded resolution”
    <pre>git config --global rerere.enabled true
git config --global rerere.autoUpdate true</pre>
  </li>
</ul>

---
nested: true
title: "Three features are done and work in isolation"
transition: none
---

<pre># All branches were tested in isolation</pre>

![Three features are done and work in isolation](/images/pu/pu-1.svg)

---
nested: true
title: "Create a temporary branch for proposed updates"
transition: none
---

<pre
  class="badge"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout -b</span><span class="alt-on">switch -c</span> pu master</pre>

![Create a temporary branch for proposed updates](/images/pu/pu-2.svg)

---
nested: true
title: "Merge topics and resolve conflicts, test all feature together"
transition: none
---

<pre>$ for b in <span class="highlight">perf</span> <span class="highlight">css</span> <span class="highlight">report</span>; do git merge $b; done</pre>

![Merge topics and resolve conflicts, test all feature together](/images/pu/pu-3.svg)

---
nested: true
title: "Back to square one"
transition: none
---

<pre>$ git reset --hard master</pre>

![Back to square one](/images/pu/pu-4.svg)

---
nested: true
title: "The second integration attempt is successful"
transition: none
---

<pre>$ for b in <span class="highlight">css</span> <span class="highlight">report</span>; do git merge $b; done</pre>

![The second integration attempt is successful](/images/pu/pu-5.svg)

---
nested: true
title: "Merge pu into master"
---

<pre
  class="badge offset long-command"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span class="alt-off">checkout</span><span class="alt-on">switch</span> master; git merge pu; git branch -d pu</pre>

![Merge pu into master](/images/pu/pu-6.svg)

---
nested: true
---

## Bisecting

<ul>
  <li>
    Attempts to find bug-introducing commits by testing a minimum set of revisions
  </li>
  <li>Enters detached <code>HEAD</code> state while searching</li>
  <li>
    After the bad commit has been found, undo it
    <pre>git revert [--no-commit] &lt;bad-commit&gt;</pre>
  </li>
  <li>
    Automate testing
    <pre>git bisect run &lt;some-script&gt;</pre>
  </li>
  <li>
    <code>some-script</code> can do things like <code>cherry-pick</code>ing reproductions,
    <a href="https://github.com/GROSSWEBER/git-bisect-demo">demo available</a>
  </li>
</ul>

---
nested: true
transition: none
class: wide-heading
---

### `v1.0` works but `v1.1` contains a regression

<pre>$ git stash push -m "whatever you're doing"</pre>

![v1.0 works but commits between v1.0 and v1.1 broke something](/images/bisect/bisect-1.svg)

---
nested: true
transition: none
---

### Start looking for the bug

<pre>$ git bisect start <span class="highlight">v1.1</span> <span class="highlight">v1.0</span></pre>

![Start searching the breaking commit](/images/bisect/bisect-2.svg)

---
nested: true
transition: none
---

### Test commit `D`

<pre>$ make test # =&gt; error</pre>

![Test your app at commit D](/images/bisect/bisect-2.svg)

---
nested: true
transition: none
---

### Give feedback about `D`

<pre>$ git bisect <span class="highlight">bad</span></pre>

![Give git feedback about the test result](/images/bisect/bisect-3.svg)

---
nested: true
transition: none
---

### Test commit `B`

<pre>$ make test # =&gt; success</pre>

![Test your app at commit B](/images/bisect/bisect-3.svg)

---
nested: true
transition: none
---

### Give feedback about `B`

<pre>$ git bisect <span class="highlight">good</span></pre>

![Give git feedback about the test result](/images/bisect/bisect-4.svg)

---
nested: true
transition: none
---

### Test commit `C`

<pre>$ make test # =&gt; success</pre>

![Test your app at commit C](/images/bisect/bisect-4.svg)

---
nested: true
transition: none
---

### Give feedback about `C`

<pre>$ git bisect <span class="highlight">good</span></pre>

![Give git feedback about the test result](/images/bisect/bisect-5.svg)

---
nested: true
transition: none
---

### Culprit found!

<pre># D is the first bad revision</pre>

![git reports first bad revision](/images/bisect/bisect-5.svg)

---
nested: true
---

### Exit search

<pre>$ git bisect reset</pre>

![After reset the graph looks like before](/images/bisect/bisect-1.svg)

---
nested: true
transition: none
---

### <a href="https://github.com/GROSSWEBER/git-bisect-demo/tree/retrofit" target="_blank"> `bisect` and `cherry-pick`</a>

<pre
  class="badge offset long-command"
  data-badge="git &lt; 2.23"
  data-badge-on="git &gt;= 2.23"
>
$ git <span><span class="alt-off">checkout -b</span><span class="alt-on">switch -c</span> repro v1.1 &amp;&amp; git commit -m 'repro'</span></pre>

![Create bug reproduction commit](/images/bisect/bisect-cherry-pick-1.svg)

---
nested: true
transition: none
---

### Start looking for the bug

<pre>$ git bisect start <span class="highlight">v1.1</span> <span class="highlight">v1.0</span></pre>

![Create bug reproduction commit](/images/bisect/bisect-cherry-pick-2.svg)

---
nested: true
transition: none
---

### Apply `repro` commit

<pre>$ git cherry-pick <span class="highlight">repro</span></pre>

![Apply reproduction on top of HEAD](/images/bisect/bisect-cherry-pick-3.svg)

---
nested: true
transition: none
---

### Test commit `D` + `R'`

<pre>$ make test # =&gt; error</pre>

![Test your app at commit D with R'](/images/bisect/bisect-cherry-pick-3.svg)

---
nested: true
transition: none
---

### Undo `R'`

<pre>$ git reset --hard HEAD~</pre>

![Undo R' and return to commit D](/images/bisect/bisect-cherry-pick-2.svg)

---
nested: true
transition: none
---

### Give feedback about `D`

<pre>$ git bisect <span class="highlight">bad</span></pre>

![Give git feedback about the test result](/images/bisect/bisect-cherry-pick-4.svg)

---
nested: true
---

### Repeat!

<pre>$ git cherry-pick <span class="highlight">repro</span></pre>

![Give git feedback about the test result](/images/bisect/bisect-cherry-pick-5.svg)

---

# Documentation

---
nested: true
---

## Written by Experts

<p>
  <a href="http://git-scm.com/docs" target="_blank">
    <img
      alt="Le Petit Robert"
      src="/images/docs/le-petit-robert.png"
      style="height: 450px"
    />
  </a>
</p>

<blockquote>
  git-rebase - Forward-port local commits to the updated upstream head
  <footer>
    <cite>
      — <a href="https://git-scm.com/docs/git-rebase/2.6.5" target="_blank">
        git-rebase 2.6.5 manpage
      </a>
    </cite>
  </footer>
</blockquote>

---
nested: true
title: "Pro Git"
---

<p>
  <a href="http://git-scm.com/book/en/v2" target="_blank">
    <img alt="Pro Git" src="/images/docs/pro-git.png" />
  </a>
</p>

---

# Image Credits

---
nested: true
title: Image credits and printing
---

<ul class="inline-images">
  <li>
    <Link :to="1">
      <img alt="Git logo" src="/images/git-logo.svg" />
      Git Logo
    </Link>
    by
    <a href="https://twitter.com/jasonlong">Jason Long</a>
    is licensed under the
    <a href="https://creativecommons.org/licenses/by/3.0/">
      Creative Commons Attribution 3.0 Unported License
    </a>
  </li>
  <li>
    <Link :to="1">
      <img alt="xkcd" src="https://imgs.xkcd.com/comics/git.png" />
      Git Comic
    </Link>
    by
    <a href="https://xkcd.com/1597/">xkcd</a>
    is licensed under the
    <a href="https://creativecommons.org/licenses/by-nc/2.5/">
      Creative Commons Attribution-NonCommercial 2.5 Generic License
    </a>
  </li>
  <li>
    <Link :to="1">
      <img alt="Git search volume" src="/images/search-volume.png" />
      SVN Search Volume
    </Link>
    by
    <a href="https://blog.gitprime.com/git-didnt-beat-svn-github-did/?ref=quuu">GitPrime</a>
  </li>
  <li>
    <Link :to="27">
      <img
        alt="Portrait of the Emperor Marcus Aurelius"
        src="/media/Roman_-_Portrait_of_the_Emperor_Marcus_Aurelius_-_Walters_23215.jpg"
      />
      Portrait of the Emperor Marcus Aurelius
    </Link>
    by Walters Art Museum is licensed under
    <a href="https://creativecommons.org/licenses/by-sa/3.0">CC BY-SA 3.0</a>
    via Wikimedia Commons
  </li>
  <li>
    <Link :to="37">
      <img src="/media/115330193-947c3600-a161-11eb-9e2b-888fa04f7e34.png" />
      Non-linear vs. linear history
    </Link>
    by Waldo Bronchart is licensed under
    <a href="https://opensource.org/license/mit/">MIT</a>
  </li>
  <li>
    <Link :to="62">
      <img src="/images/branching-strategies/gitflow.png" />
      git-flow
    </Link>
    by
    <a href="http://nvie.com/posts/a-successful-git-branching-model/">Vincent Driessen</a>
  </li>
  <li>
    <Link :to="63">
      <img src="/images/branching-strategies/hubflow.png" />
      hubflow
    </Link>
    by
    <a href="https://datasift.github.io/gitflow/GitFlowForGitHub.html">DataSift</a>
  </li>
  <li>
    <Link :to="64">
      <img src="/media/gitgerrit-webinar-lm-20130126-series-2-final-workflow.png" />
      Gerrit Workflow
    </Link>
    by
    <a href="https://www.slideshare.net/collabNet/gerrit-webinar-9414">CollabNet, Inc.</a>
  </li>
  <li>
    <Link :to="109">
      <img alt="Le Petit Robert" src="/images/docs/le-petit-robert.png" />
      Le Petit Robert
    </Link>
    by
    <a href="https://www.lerobert.com">Éditions Le Robert</a>
  </li>
  <li>
    <Link :to="110">
      <img alt="Pro Git" src="/images/docs/pro-git.png" />
      Pro Git
    </Link>
    by
    <a href="http://www.apress.com/">Apress</a>
  </li>
</ul>

<p>
  <a href="./export" target="_blank">
    Show a printable version of this presentation. Use your browser to print.
  </a>
</p>
