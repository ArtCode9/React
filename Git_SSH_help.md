# Git & GitHub SSH Authentication Guide

## 1. Introduction

GitHub supports two primary protocols for Git operations:

- HTTPS
- SSH

Both allow developers to clone repositories, pull changes, and push commits.

## 2. HTTPS vs SSH

| Feature | HTTPS | SSH |
|---|---|---|
| Authentication | Token or credential manager | SSH key |
| Account password | Not supported | Not required |
| Clone | Supported | Supported |
| Pull | Supported | Supported |
| Push | Supported | Supported |
| Recommended for this workstation | No | Yes |

## 3. Why HTTPS Push Failed

### Error

```text
remote: Invalid username or token.
Password authentication is not supported for Git operations.
fatal: Authentication failed
```

### Reason

The repository uses an HTTPS remote URL:

```text
https://github.com/ArtCode9/React.git
```

GitHub discontinued password authentication for Git operations on August 13, 2021.

To continue using HTTPS, we must use a Personal Access Token (PAT) or a supported credential manager.

Alternatively, we can switch to SSH authentication.

## 4. SSH Architecture

```text
Ubuntu Computer
      │
      ▼
Local SSH Key Pair
      │
      ├── Private Key (Keep Secret)
      │
      └── Public Key (Added to GitHub)
                │
                ▼
          GitHub Account
                │
                ▼
          Git Repositories
```

One SSH key pair can authenticate multiple repositories belonging to the same GitHub account, provided the account has the required permissions.

## 5. Check Existing SSH Keys

```bash
ls -la ~/.ssh
```

### Command explanation

- `ls`: Lists files and directories.
- `-l`: Displays detailed information.
- `-a`: Includes hidden files.
- `~/.ssh`: SSH configuration directory.

Example:

```text
.ssh/
├── id_ed25519
├── id_ed25519.pub
├── known_hosts
└── config
```

| File | Purpose |
|---|---|
| `id_ed25519` | Private SSH key |
| `id_ed25519.pub` | Public SSH key |
| `known_hosts` | Previously contacted SSH servers |
| `config` | Optional SSH configuration |

**Security warning:** Never share, upload, or commit the private SSH key.

## 6. Test GitHub SSH Connection

```bash
ssh -T git@github.com
```

### Command explanation

- `ssh`: Secure Shell client.
- `-T`: Disables pseudo-terminal allocation.
- `git`: GitHub's SSH service username.
- `github.com`: Remote server.

Expected output:

```text
Hi ArtCode9! You've successfully authenticated,
but GitHub does not provide shell access.
```

This confirms that GitHub recognizes the SSH key.

## 7. Check Repository Remote

Navigate to the project:

```bash
cd ~/Desktop/React
```

Check the remote URL:

```bash
git remote -v
```

### Command explanation

- `git remote`: Manages remote repository connections.
- `-v`: Displays remote URLs.

Example output:

```text
origin https://github.com/ArtCode9/React.git (fetch)
origin https://github.com/ArtCode9/React.git (push)
```

## 8. Change HTTPS to SSH

```bash
git remote set-url origin git@github.com:ArtCode9/React.git
```

### Command explanation

| Part | Description |
|---|---|
| `git` | Version control program |
| `remote` | Manage remote repositories |
| `set-url` | Change the remote URL |
| `origin` | Remote repository name |
| `git@github.com` | GitHub SSH connection |
| `ArtCode9/React.git` | Repository owner and name |

This command only changes the local repository configuration. It does not delete commits or modify files.

## 9. Verify the New Remote

```bash
git remote -v
```

Expected output:

```text
origin git@github.com:ArtCode9/React.git (fetch)
origin git@github.com:ArtCode9/React.git (push)
```

## 10. Push Changes to GitHub

```bash
git push -u origin main
```

### Command explanation

- `git push`: Uploads local commits to the remote repository.
- `-u`: Sets the upstream tracking branch.
- `origin`: Remote repository.
- `main`: Local branch being pushed.

After setting the upstream branch, future pushes can use:

```bash
git push
```

## 11. Standard Git Workflow

### Step 1 — Check repository status

```bash
git status
```

### Step 2 — Stage changes

```bash
git add .
```

Stages new, modified, and deleted files under the current directory.

### Step 3 — Create a commit

```bash
git commit -m "Describe your changes"
```

Creates a local commit with a descriptive message.

### Step 4 — Push to GitHub

```bash
git push
```

Uploads local commits to the configured upstream branch.

## 12. Clone New Projects Using SSH

Instead of cloning with HTTPS:

```bash
git clone https://github.com/ArtCode9/React.git
```

Use SSH:

```bash
git clone git@github.com:ArtCode9/React.git
```

This allows the repository to use the existing SSH key.

## 13. Common Git Commands

| Command | Description |
|---|---|
| `git status` | Check repository status |
| `git log --oneline` | View commit history |
| `git remote -v` | View remote URLs |
| `git branch` | List local branches |
| `git add .` | Stage changes |
| `git commit -m "message"` | Create a commit |
| `git push` | Push commits |
| `git pull` | Fetch and integrate remote changes |
| `git clone` | Clone a repository |

## 14. Troubleshooting

### Permission denied (publickey)

Test the SSH connection:

```bash
ssh -T git@github.com
```

Check loaded SSH keys:

```bash
ssh-add -l
```

### HTTPS authentication error

Check the remote URL:

```bash
git remote -v
```

If the remote starts with `https://`, change it to SSH.

### No upstream branch

```bash
git push -u origin main
```

## 15. Security Best Practices

- Never share your private SSH key.
- Never commit SSH keys or access tokens.
- Protect your SSH key with a passphrase.
- Use SSH for personal development repositories.
- Use descriptive commit messages.
- Review changes before committing.
- Verify GitHub's host key when connecting for the first time.

## 16. Quick Reference

```bash
# Test SSH
ssh -T git@github.com

# Check remote
git remote -v

# Change remote to SSH
git remote set-url origin git@github.com:ArtCode9/React.git

# Push and set upstream
git push -u origin main

# Future pushes
git push
```

-------------------------------------------
-------------------------------------------
-------------------------------------------
-------------------------------------------

# SSH Passphrase Security

A passphrase encrypts the private SSH key and protects it if someone gains access to the key file.

### 1. Add or Change the Passphrase

```bash
ssh-keygen -p -f ~/.ssh/id_ed25519
```

- `ssh-keygen`: Manages SSH keys.
- `-p`: Changes the key's passphrase.
- `-f`: Specifies the private key file.

Enter the old passphrase (or press Enter if none exists), then enter and confirm the new passphrase.

### 2. Add the Key to SSH Agent

```bash
ssh-add ~/.ssh/id_ed25519
```

Unlocks the private key and loads it into the SSH agent, allowing Git operations without repeatedly entering the passphrase.

### 3. List Loaded SSH Keys

```bash
ssh-add -l
```

Displays the fingerprints of the keys loaded into the SSH agent.

### 4. Test GitHub Authentication

```bash
ssh -T git@github.com
```

Verifies that GitHub recognizes the SSH key.

### 5. Remove the Key from SSH Agent

```bash
ssh-add -d ~/.ssh/id_ed25519
```

Removes the loaded identity from the agent without deleting the private key file.

### Security Notes

- Never share or commit your private SSH key.
- Always protect your private key with a strong passphrase.
- Adding a passphrase does not change the public key or require updating GitHub.
- After restarting Ubuntu, you may need to load the key into the SSH agent again.