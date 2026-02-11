---
title: "Gestion des utilisateurs Active Directory avec PowerShell"
date: "2026-02-08"
category: "admin-systeme"
tags: ["Active Directory", "PowerShell", "Users", "Automation"]
description: "Automatisez la création, modification et suppression d'utilisateurs Active Directory avec PowerShell"
featured: false
---

## Introduction

La gestion manuelle des utilisateurs dans Active Directory peut être fastidieuse. PowerShell permet d'automatiser ces tâches répétitives et de gagner un temps précieux.

## Module Active Directory

Importez le module Active Directory :

```powershell
Import-Module ActiveDirectory
```

## Création d'utilisateurs

### Utilisateur unique

```powershell
$password = ConvertTo-SecureString "P@ssw0rd123!" -AsPlainText -Force

New-ADUser `
    -Name "Jean Dupont" `
    -GivenName "Jean" `
    -Surname "Dupont" `
    -SamAccountName "jdupont" `
    -UserPrincipalName "jdupont@domaine.local" `
    -Path "OU=Users,DC=domaine,DC=local" `
    -AccountPassword $password `
    -Enabled $true `
    -ChangePasswordAtLogon $true
```

### Import depuis CSV

Créez un fichier CSV avec les colonnes : Prenom, Nom, Login, Email

```powershell
$users = Import-Csv -Path "C:\users.csv" -Delimiter ";"

foreach ($user in $users) {
    $password = ConvertTo-SecureString "P@ssw0rd123!" -AsPlainText -Force

    New-ADUser `
        -Name "$($user.Prenom) $($user.Nom)" `
        -GivenName $user.Prenom `
        -Surname $user.Nom `
        -SamAccountName $user.Login `
        -UserPrincipalName $user.Email `
        -AccountPassword $password `
        -Enabled $true
}
```

## Modification d'utilisateurs

### Changer le département

```powershell
Set-ADUser -Identity "jdupont" -Department "IT" -Title "Administrateur Système"
```

### Ajouter à un groupe

```powershell
Add-ADGroupMember -Identity "Admins-IT" -Members "jdupont"
```

## Recherche d'utilisateurs

### Utilisateurs inactifs

```powershell
$inactifDepuis = (Get-Date).AddDays(-90)

Get-ADUser -Filter {LastLogonDate -lt $inactifDepuis} -Properties LastLogonDate |
    Select-Object Name, SamAccountName, LastLogonDate
```

### Utilisateurs d'une OU spécifique

```powershell
Get-ADUser -SearchBase "OU=IT,DC=domaine,DC=local" -Filter * |
    Select-Object Name, SamAccountName
```

## Suppression d'utilisateurs

### Désactivation

```powershell
Disable-ADAccount -Identity "jdupont"
```

### Suppression définitive

```powershell
Remove-ADUser -Identity "jdupont" -Confirm:$false
```

## Script complet d'onboarding

```powershell
function New-EmployeeAccount {
    param(
        [string]$Prenom,
        [string]$Nom,
        [string]$Departement,
        [string]$OU
    )

    # Génération du login
    $login = ($Prenom.Substring(0,1) + $Nom).ToLower()
    $email = "$login@domaine.local"

    # Mot de passe temporaire
    $password = ConvertTo-SecureString "Temp@$(Get-Random -Minimum 1000 -Maximum 9999)" -AsPlainText -Force

    # Création de l'utilisateur
    New-ADUser `
        -Name "$Prenom $Nom" `
        -GivenName $Prenom `
        -Surname $Nom `
        -SamAccountName $login `
        -UserPrincipalName $email `
        -Path $OU `
        -AccountPassword $password `
        -Department $Departement `
        -Enabled $true `
        -ChangePasswordAtLogon $true

    Write-Host "Utilisateur $login créé avec succès !" -ForegroundColor Green
}

# Exemple d'utilisation
New-EmployeeAccount -Prenom "Marie" -Nom "Martin" -Departement "RH" -OU "OU=Users,DC=domaine,DC=local"
```

## Conclusion

PowerShell simplifie considérablement la gestion d'Active Directory. Ces scripts peuvent être adaptés selon vos besoins spécifiques.
