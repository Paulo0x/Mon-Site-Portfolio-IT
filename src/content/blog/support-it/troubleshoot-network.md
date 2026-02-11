---
title: "Dépannage réseau Windows : Guide pratique"
date: "2026-02-09"
category: "support-it"
tags: ["Troubleshooting", "Network", "Windows", "Diagnostics"]
description: "Méthodologie et outils essentiels pour diagnostiquer les problèmes réseau sur Windows"
featured: true
---

## Introduction

Les problèmes réseau sont parmi les plus fréquents en support IT. Voici une méthodologie étape par étape pour les résoudre efficacement.

## 1. Vérification de base

### Vérifier la connectivité physique

- Le câble Ethernet est-il branché ?
- Le WiFi est-il activé ?
- Les LEDs de la carte réseau sont-elles allumées ?

### Vérifier la configuration IP

```cmd
ipconfig /all
```

Vérifiez :
- Adresse IP obtenue (pas en 169.254.x.x)
- Masque de sous-réseau correct
- Passerelle par défaut configurée
- Serveurs DNS présents

## 2. Tests de connectivité

### Test local

Ping de la boucle locale :

```cmd
ping 127.0.0.1
```

### Test de la passerelle

```cmd
ping 192.168.1.1
```

Si échec : problème entre le PC et le routeur.

### Test Internet

```cmd
ping 8.8.8.8
```

Si échec mais passerelle OK : problème de routage ou FAI.

### Test DNS

```cmd
ping google.com
nslookup google.com
```

Si ping par IP OK mais pas par nom : problème DNS.

## 3. Diagnostics avancés

### Traceroute

Identifier où les paquets sont bloqués :

```cmd
tracert google.com
```

### Afficher la table de routage

```cmd
route print
```

### Vider le cache DNS

```cmd
ipconfig /flushdns
```

### Renouveler l'adresse IP

```cmd
ipconfig /release
ipconfig /renew
```

## 4. Outils Windows

### Network Reset

```powershell
netsh winsock reset
netsh int ip reset
```

Redémarrer le PC après ces commandes.

### Réinitialiser TCP/IP

```cmd
netsh int ip reset resetlog.txt
```

### Diagnostic réseau Windows

```cmd
msdt.exe -id NetworkDiagnosticsWeb
```

## 5. Vérification du pare-feu

### Désactiver temporairement

```powershell
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled False
```

⚠️ Réactiver après le test !

```powershell
Set-NetFirewallProfile -Profile Domain,Public,Private -Enabled True
```

### Afficher les règles

```powershell
Get-NetFirewallRule | Where-Object {$_.Enabled -eq "True"} | Select-Object DisplayName, Direction
```

## 6. Problèmes courants et solutions

### Pas d'accès Internet mais réseau local OK

**Causes possibles** :
- DNS incorrects
- Problème de routage
- Pare-feu bloque le trafic

**Solution** :
```cmd
# Changer les DNS
netsh interface ip set dns "Ethernet" static 8.8.8.8
netsh interface ip add dns "Ethernet" 8.8.4.4 index=2
```

### IP en 169.254.x.x (APIPA)

**Cause** : Pas de serveur DHCP accessible

**Solution** :
1. Vérifier le serveur DHCP
2. Ou configurer une IP statique :

```cmd
netsh interface ip set address "Ethernet" static 192.168.1.100 255.255.255.0 192.168.1.1
```

### Connexion lente

**Diagnostics** :
```powershell
# Tester la vitesse
Test-NetConnection -ComputerName google.com -DiagnosisType Detailed
```

**Solutions** :
- Mettre à jour les pilotes réseau
- Vérifier l'utilisation de la bande passante
- Scanner les malwares

## 7. Script de diagnostic automatique

```powershell
function Test-NetworkConnectivity {
    Write-Host "=== Diagnostic Réseau ===" -ForegroundColor Cyan

    # Configuration IP
    Write-Host "`nConfiguration IP :" -ForegroundColor Yellow
    ipconfig /all | Select-String "IPv4", "Masque", "Passerelle", "DNS"

    # Test passerelle
    $gateway = (Get-NetIPConfiguration).IPv4DefaultGateway.NextHop
    Write-Host "`nTest de la passerelle ($gateway) :" -ForegroundColor Yellow
    Test-Connection -ComputerName $gateway -Count 2 -Quiet

    # Test Internet
    Write-Host "`nTest Internet (8.8.8.8) :" -ForegroundColor Yellow
    Test-Connection -ComputerName 8.8.8.8 -Count 2 -Quiet

    # Test DNS
    Write-Host "`nTest DNS (google.com) :" -ForegroundColor Yellow
    Resolve-DnsName google.com -ErrorAction SilentlyContinue
}

Test-NetworkConnectivity
```

## Conclusion

Avec cette méthodologie, vous pouvez résoudre la majorité des problèmes réseau. Documentez toujours vos interventions pour faciliter le suivi !
