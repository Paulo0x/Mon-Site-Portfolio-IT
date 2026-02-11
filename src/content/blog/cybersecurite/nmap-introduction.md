---
title: "Introduction à Nmap pour la découverte réseau"
date: "2026-02-06"
category: "cybersecurite"
tags: ["Nmap", "Security", "Scanning", "Reconnaissance"]
description: "Apprenez à utiliser Nmap pour scanner et découvrir les hôtes et services sur votre réseau"
featured: true
---

## Introduction

Nmap (Network Mapper) est l'outil de référence pour la découverte réseau et l'audit de sécurité. Il permet de scanner les hôtes, identifier les services et détecter les vulnérabilités.

⚠️ **Important** : N'utilisez Nmap que sur vos propres réseaux ou avec autorisation explicite.

## Installation

### Linux (Debian/Ubuntu)

```bash
sudo apt update
sudo apt install nmap
```

### Windows

Téléchargez depuis [nmap.org](https://nmap.org/download.html)

## Scans de base

### Découverte d'hôtes

```bash
# Ping scan (découvrir les hôtes actifs)
nmap -sn 192.168.1.0/24

# Sans ping (utile si ICMP bloqué)
nmap -Pn 192.168.1.10
```

### Scan de ports

```bash
# Scan rapide des ports courants
nmap 192.168.1.10

# Scan de tous les ports
nmap -p- 192.168.1.10

# Scan de ports spécifiques
nmap -p 22,80,443 192.168.1.10

# Scan d'une plage de ports
nmap -p 1-1000 192.168.1.10
```

## Types de scans

### TCP Connect Scan (-sT)

Le plus basique, établit une connexion TCP complète.

```bash
nmap -sT 192.168.1.10
```

**Avantages** : Fiable, ne nécessite pas de privilèges root
**Inconvénients** : Facilement détectable

### SYN Scan (-sS)

Scan furtif, n'établit pas la connexion complète.

```bash
sudo nmap -sS 192.168.1.10
```

**Avantages** : Plus rapide et discret
**Inconvénients** : Nécessite root/admin

### UDP Scan (-sU)

Scan des ports UDP (plus lent).

```bash
sudo nmap -sU 192.168.1.10
```

**Ports UDP courants** :
- 53 : DNS
- 161 : SNMP
- 69 : TFTP

## Détection de services et OS

### Détection de version (-sV)

Identifie les services et leurs versions :

```bash
nmap -sV 192.168.1.10
```

Exemple de sortie :
```
PORT    STATE SERVICE  VERSION
22/tcp  open  ssh      OpenSSH 8.2p1 Ubuntu
80/tcp  open  http     nginx 1.18.0
443/tcp open  https    nginx 1.18.0
```

### Détection d'OS (-O)

```bash
sudo nmap -O 192.168.1.10
```

### Scan agressif (-A)

Combine détection d'OS, de version, scripts NSE et traceroute :

```bash
sudo nmap -A 192.168.1.10
```

## Scripts NSE (Nmap Scripting Engine)

### Scripts de vulnérabilités

```bash
# Tous les scripts de vulnérabilités
nmap --script vuln 192.168.1.10

# Script spécifique
nmap --script http-shellshock 192.168.1.10
```

### Scripts utiles

```bash
# Énumération SMB
nmap --script smb-enum-shares,smb-enum-users 192.168.1.10

# Détection de services web
nmap --script http-enum 192.168.1.10

# Test d'authentification par défaut
nmap --script auth 192.168.1.10
```

## Options avancées

### Timing

Nmap propose 6 niveaux de timing (T0 à T5) :

```bash
# T0 : Paranoid (très lent, furtif)
nmap -T0 192.168.1.10

# T3 : Normal (défaut)
nmap -T3 192.168.1.10

# T5 : Insane (très rapide, bruyant)
nmap -T5 192.168.1.10
```

### Évasion de pare-feu

```bash
# Fragmenter les paquets
nmap -f 192.168.1.10

# Utiliser des leurres
nmap -D RND:10 192.168.1.10

# Spoofer l'adresse source
nmap -S 192.168.1.50 192.168.1.10
```

### Sortie des résultats

```bash
# Sortie normale (terminal)
nmap 192.168.1.10

# Sortie XML
nmap -oX scan.xml 192.168.1.10

# Sortie grepable
nmap -oG scan.txt 192.168.1.10

# Tous les formats
nmap -oA scan 192.168.1.10
```

## Scans pratiques

### Scan d'audit de sécurité complet

```bash
sudo nmap -sS -sV -O -A --script vuln -p- -T4 -oA audit_complet 192.168.1.10
```

### Découverte rapide du réseau

```bash
nmap -sn 192.168.1.0/24 -oG - | awk '/Up$/{print $2}'
```

### Identifier les serveurs web

```bash
nmap -p 80,443,8080,8443 --open 192.168.1.0/24
```

## Interpréter les résultats

### États des ports

- **open** : Service en écoute, accepte les connexions
- **closed** : Pas de service, mais port accessible
- **filtered** : Pare-feu bloque les sondes
- **unfiltered** : Accessible mais état inconnu
- **open|filtered** : Nmap ne peut déterminer
- **closed|filtered** : Nmap ne peut déterminer

## Bonnes pratiques

1. **Autorisation** : Ne scanner que vos propres systèmes
2. **Documentation** : Consigner tous les scans effectués
3. **Timing** : Adapter la vitesse selon le contexte
4. **Précision** : Combiner plusieurs types de scans
5. **Discrétion** : Utiliser des options furtives si nécessaire

## Conclusion

Nmap est un outil puissant pour l'audit de sécurité et la découverte réseau. Maîtrisez-le progressivement en commençant par les scans de base.

## Ressources

- Documentation officielle : [nmap.org/docs.html](https://nmap.org/docs.html)
- Scripts NSE : [nmap.org/nsedoc/](https://nmap.org/nsedoc/)
- Livre "Nmap Network Scanning" par Gordon Lyon
