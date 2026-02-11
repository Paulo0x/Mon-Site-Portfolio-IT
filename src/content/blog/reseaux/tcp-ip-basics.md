---
title: "Les fondamentaux du protocole TCP/IP"
date: "2026-02-07"
category: "reseaux"
tags: ["TCP/IP", "Networking", "Protocols", "OSI"]
description: "Comprendre les bases du modèle TCP/IP et son fonctionnement dans les réseaux modernes"
featured: false
---

## Introduction

Le modèle TCP/IP (Transmission Control Protocol/Internet Protocol) est le fondement de la communication sur Internet et dans la plupart des réseaux modernes.

## Le modèle TCP/IP

Le modèle TCP/IP se compose de 4 couches :

### 1. Couche Application

**Rôle** : Interface avec les applications utilisateur

**Protocoles principaux** :
- HTTP/HTTPS : Navigation web
- FTP : Transfert de fichiers
- SMTP : Envoi d'emails
- DNS : Résolution de noms
- SSH : Connexion sécurisée

### 2. Couche Transport

**Rôle** : Gestion de la transmission des données

**Protocoles** :

**TCP (Transmission Control Protocol)** :
- Orienté connexion
- Fiable (acquittement, retransmission)
- Contrôle de flux
- Exemples : HTTP, FTP, SSH

**UDP (User Datagram Protocol)** :
- Sans connexion
- Rapide mais non fiable
- Pas d'acquittement
- Exemples : DNS, streaming vidéo, jeux

### 3. Couche Internet

**Rôle** : Routage des paquets

**Protocoles** :
- **IP (Internet Protocol)** : Adressage et routage
- **ICMP** : Messages de contrôle (ping)
- **ARP** : Résolution IP → MAC

### 4. Couche Accès Réseau

**Rôle** : Transmission physique des données

**Technologies** :
- Ethernet
- WiFi (802.11)
- PPP

## Adressage IP

### IPv4

Format : 4 octets (ex: 192.168.1.10)

**Classes principales** :

| Classe | Plage | Masque par défaut | Usage |
|--------|-------|-------------------|-------|
| A | 0.0.0.0 - 127.255.255.255 | /8 | Très grands réseaux |
| B | 128.0.0.0 - 191.255.255.255 | /16 | Réseaux moyens |
| C | 192.0.0.0 - 223.255.255.255 | /24 | Petits réseaux |

**Adresses privées** (RFC 1918) :
- 10.0.0.0/8
- 172.16.0.0/12
- 192.168.0.0/16

### IPv6

Format : 8 groupes de 4 chiffres hexadécimaux (ex: 2001:0db8:85a3:0000:0000:8a2e:0370:7334)

**Avantages** :
- Espace d'adressage quasi illimité
- Pas besoin de NAT
- Configuration automatique
- Sécurité intégrée (IPsec)

## Le processus de communication TCP

### Établissement de connexion (Three-Way Handshake)

```
Client                    Serveur
  |                          |
  |--- SYN (seq=100) ------->|
  |                          |
  |<-- SYN-ACK (seq=300, ---|
  |     ack=101)             |
  |                          |
  |--- ACK (ack=301) ------->|
  |                          |
  |    [Connexion établie]   |
```

### Transfert de données

1. Le client envoie des données
2. Le serveur acquitte (ACK) la réception
3. Mécanisme de sliding window pour l'efficacité
4. Retransmission si paquets perdus

### Fermeture de connexion (Four-Way Handshake)

```
Client                    Serveur
  |                          |
  |--- FIN ----------------->|
  |<-- ACK -----------------|
  |                          |
  |<-- FIN -----------------|
  |--- ACK ----------------->|
  |                          |
  | [Connexion fermée]       |
```

## Ports TCP/UDP

Les ports permettent de distinguer les services sur une même machine.

**Ports bien connus (0-1023)** :
- 20/21 : FTP
- 22 : SSH
- 23 : Telnet
- 25 : SMTP
- 53 : DNS
- 80 : HTTP
- 443 : HTTPS
- 3389 : RDP

## NAT (Network Address Translation)

Le NAT permet à plusieurs machines avec des IPs privées de partager une IP publique.

**Types** :
- **PAT (Port Address Translation)** : Le plus courant
- **Static NAT** : Mapping 1:1
- **Dynamic NAT** : Pool d'IPs publiques

## Diagnostics réseau

### Afficher la configuration

```bash
# Linux
ip addr show
ip route show

# Windows
ipconfig
route print
```

### Tests de connectivité

```bash
# Test simple
ping 8.8.8.8

# Traceroute
traceroute google.com  # Linux
tracert google.com     # Windows

# Test de port
telnet google.com 80
nc -zv google.com 80
```

### Capture de paquets

```bash
# Wireshark en ligne de commande
tshark -i eth0 -f "tcp port 80"

# tcpdump
tcpdump -i eth0 port 80
```

## Conclusion

Comprendre TCP/IP est essentiel pour tout professionnel des réseaux. Ces concepts sont la base pour le diagnostic, la configuration et la sécurisation des infrastructures.

## Ressources

- RFC 791 : Internet Protocol
- RFC 793 : TCP
- RFC 768 : UDP
