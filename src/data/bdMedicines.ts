
const FAMILIES: Array<{ g: string; p: Array<[string, string, number]> }> = [
  {
    "g": "Paracetamol",
    "p": [
      [
        "Napa 500mg Tablet",
        "Beximco",
        1.2
      ],
      [
        "Napa Extend 665mg Tablet",
        "Beximco",
        2
      ],
      [
        "Napa Extra 500/65mg Tablet",
        "Beximco",
        2.5
      ],
      [
        "Napa One 1000mg Tablet",
        "Beximco",
        2.25
      ],
      [
        "Napa Rapid 500mg Tablet",
        "Beximco",
        1.3
      ],
      [
        "Napa Syrup 60ml",
        "Beximco",
        35
      ],
      [
        "Napa Drops 15ml",
        "Beximco",
        25
      ],
      [
        "Napa Suppository 125mg",
        "Beximco",
        7
      ],
      [
        "Napa Suppository 250mg",
        "Beximco",
        10
      ],
      [
        "Napa Suppository 500mg",
        "Beximco",
        15
      ],
      [
        "Napa IV 100ml Infusion",
        "Beximco",
        150
      ],
      [
        "Ace 500mg Tablet",
        "Square",
        1.2
      ],
      [
        "Ace Plus Tablet",
        "Square",
        2.5
      ],
      [
        "Ace XR 665mg Tablet",
        "Square",
        2
      ],
      [
        "Ace Power 1000mg Tablet",
        "Square",
        2.25
      ],
      [
        "Ace Syrup 60ml",
        "Square",
        35
      ],
      [
        "Ace Drops 15ml",
        "Square",
        25
      ],
      [
        "Ace Suppository 125mg",
        "Square",
        7
      ],
      [
        "Ace Suppository 250mg",
        "Square",
        10
      ],
      [
        "Ace Suppository 500mg",
        "Square",
        15
      ],
      [
        "Renova 500mg Tablet",
        "Opsonin",
        1.2
      ],
      [
        "Renova XR 665mg Tablet",
        "Opsonin",
        2
      ],
      [
        "Renova Syrup 60ml",
        "Opsonin",
        35
      ],
      [
        "Fast 500mg Tablet",
        "ACME",
        1.2
      ],
      [
        "Fast XR 665mg Tablet",
        "ACME",
        2
      ],
      [
        "Fast Plus Tablet",
        "ACME",
        2.5
      ],
      [
        "Fast Syrup 60ml",
        "ACME",
        35
      ],
      [
        "Tamen 500mg Tablet",
        "SK+F",
        1.2
      ],
      [
        "Tamen XR 665mg Tablet",
        "SK+F",
        2
      ],
      [
        "Tamen Syrup 60ml",
        "SK+F",
        35
      ],
      [
        "Xpa 500mg Tablet",
        "Aristopharma",
        1.2
      ],
      [
        "Xpa XR 665mg Tablet",
        "Aristopharma",
        2
      ],
      [
        "Xpa Syrup 60ml",
        "Aristopharma",
        35
      ],
      [
        "Reset 500mg Tablet",
        "Incepta",
        1.2
      ],
      [
        "Reset Plus Tablet",
        "Incepta",
        2.5
      ],
      [
        "Reset Syrup 60ml",
        "Incepta",
        35
      ],
      [
        "Pyripen 500mg Tablet",
        "Renata",
        1.2
      ],
      [
        "Feva 500mg Tablet",
        "Popular",
        1.2
      ],
      [
        "Feva Plus Tablet",
        "Popular",
        2.5
      ],
      [
        "Pyralgin 500mg Tablet",
        "Drug International",
        1.2
      ],
      [
        "Tempa 500mg Tablet",
        "Healthcare",
        1.2
      ]
    ]
  },
  {
    "g": "Aceclofenac",
    "p": [
      [
        "Flexi 100mg Tablet",
        "Square",
        4.5
      ],
      [
        "Flexi SR 200mg Tablet",
        "Square",
        9
      ],
      [
        "Aclo 100mg Tablet",
        "ACME",
        4.5
      ],
      [
        "Aclo SR 200mg Tablet",
        "ACME",
        9
      ],
      [
        "Reservix 100mg Tablet",
        "Incepta",
        4.5
      ],
      [
        "Fenac 100mg Tablet",
        "Beximco",
        4.5
      ],
      [
        "Acerux 100mg Tablet",
        "Aristopharma",
        4.5
      ],
      [
        "Melfen 100mg Tablet",
        "Opsonin",
        4.5
      ],
      [
        "Acenac 100mg Tablet",
        "Healthcare",
        4.5
      ],
      [
        "Torax 100mg Tablet",
        "SK+F",
        4.5
      ],
      [
        "Painex 100mg Tablet",
        "Popular",
        4.5
      ],
      [
        "Aceclof 100mg Tablet",
        "Renata",
        4.5
      ]
    ]
  },
  {
    "g": "Ketorolac Tromethamine",
    "p": [
      [
        "Toradolin 10mg Tablet",
        "Square",
        12
      ],
      [
        "Toradolin 30mg Injection",
        "Square",
        55
      ],
      [
        "Rolac 10mg Tablet",
        "Renata",
        12
      ],
      [
        "Rolac 30mg Injection",
        "Renata",
        55
      ],
      [
        "Ketorol 10mg Tablet",
        "Incepta",
        12
      ],
      [
        "Ketorol 30mg Injection",
        "Incepta",
        55
      ],
      [
        "Dolor 10mg Tablet",
        "Beximco",
        12
      ],
      [
        "Etorac 10mg Tablet",
        "Aristopharma",
        12
      ],
      [
        "Zorolac 10mg Tablet",
        "Healthcare",
        12
      ],
      [
        "Keto 10mg Tablet",
        "Opsonin",
        12
      ],
      [
        "Trolac 10mg Tablet",
        "ACME",
        12
      ],
      [
        "Ketopain 10mg Tablet",
        "Popular",
        12
      ]
    ]
  },
  {
    "g": "Naproxen + Esomeprazole",
    "p": [
      [
        "Napro-A Plus 500/20mg Tablet",
        "ACME",
        12
      ],
      [
        "Napro-A Plus 375/20mg Tablet",
        "ACME",
        10
      ],
      [
        "Naspro Plus 500/20mg Tablet",
        "Square",
        12
      ],
      [
        "Naspro Plus 375/20mg Tablet",
        "Square",
        10
      ],
      [
        "Naprosyn Plus 500/20mg Tablet",
        "Radiant",
        13
      ],
      [
        "Naprox Plus 500/20mg Tablet",
        "SK+F",
        12
      ],
      [
        "Naprol Plus 500/20mg Tablet",
        "Incepta",
        12
      ],
      [
        "Anaprox Plus 500/20mg Tablet",
        "Beximco",
        12
      ],
      [
        "Naxen Plus 500/20mg Tablet",
        "Aristopharma",
        12
      ],
      [
        "Xenopro Plus 500/20mg Tablet",
        "Healthcare",
        12
      ],
      [
        "Napronil Plus 500/20mg Tablet",
        "Opsonin",
        12
      ],
      [
        "Naprodol Plus 500/20mg Tablet",
        "Renata",
        12
      ]
    ]
  },
  {
    "g": "Etoricoxib",
    "p": [
      [
        "Etorix 60mg Tablet",
        "Incepta",
        8
      ],
      [
        "Etorix 90mg Tablet",
        "Incepta",
        12
      ],
      [
        "Etorix 120mg Tablet",
        "Incepta",
        15
      ],
      [
        "Tori 60mg Tablet",
        "Square",
        8
      ],
      [
        "Tori 90mg Tablet",
        "Square",
        12
      ],
      [
        "Tori 120mg Tablet",
        "Square",
        15
      ],
      [
        "Etocox 90mg Tablet",
        "Beximco",
        12
      ],
      [
        "Etocox 120mg Tablet",
        "Beximco",
        15
      ],
      [
        "Arcoxia 90mg Tablet",
        "Healthcare",
        14
      ],
      [
        "Etorib 90mg Tablet",
        "Aristopharma",
        12
      ],
      [
        "Etoxib 90mg Tablet",
        "ACME",
        12
      ],
      [
        "Coxib 90mg Tablet",
        "Renata",
        12
      ],
      [
        "Etova 90mg Tablet",
        "Opsonin",
        12
      ],
      [
        "Etoshine 90mg Tablet",
        "Popular",
        12
      ]
    ]
  },
  {
    "g": "Diclofenac Sodium",
    "p": [
      [
        "Clofenac 50mg Tablet",
        "Square",
        1.5
      ],
      [
        "Clofenac SR 100mg Tablet",
        "Square",
        4
      ],
      [
        "Clofenac Gel 30gm",
        "Square",
        65
      ],
      [
        "Clofenac Injection 75mg",
        "Square",
        22
      ],
      [
        "Clofenac Suppository 50mg",
        "Square",
        12
      ],
      [
        "Voltaren 50mg Tablet",
        "Novartis",
        3
      ],
      [
        "Voltaren SR 100mg Tablet",
        "Novartis",
        7
      ],
      [
        "Voltaren Gel 20gm",
        "Novartis",
        110
      ],
      [
        "A-Fenac 50mg Tablet",
        "ACME",
        1.5
      ],
      [
        "A-Fenac SR 100mg Tablet",
        "ACME",
        4
      ],
      [
        "Diclofen 50mg Tablet",
        "Opsonin",
        1.5
      ],
      [
        "Diclo-B 50mg Tablet",
        "Beximco",
        1.5
      ],
      [
        "Fenaton 50mg Tablet",
        "Incepta",
        1.5
      ]
    ]
  },
  {
    "g": "Ibuprofen & Muscle Relaxants",
    "p": [
      [
        "Flamex 400mg Tablet",
        "ACME",
        1.6
      ],
      [
        "Flamex Syrup 100ml",
        "ACME",
        45
      ],
      [
        "Ibufen 400mg Tablet",
        "Square",
        1.6
      ],
      [
        "Ibufen Syrup 100ml",
        "Square",
        45
      ],
      [
        "Profen 400mg Tablet",
        "Beximco",
        1.6
      ],
      [
        "Brufen 400mg Tablet",
        "Drug International",
        1.8
      ],
      [
        "Reufen 400mg Tablet",
        "Renata",
        1.6
      ],
      [
        "Inbufen 400mg Tablet",
        "Incepta",
        1.6
      ],
      [
        "Doloram Plus Tablet",
        "Incepta",
        8
      ],
      [
        "Anadol Plus Tablet",
        "Beximco",
        8
      ],
      [
        "Tramazac Plus Tablet",
        "Renata",
        8
      ],
      [
        "Myolax 50mg Tablet",
        "Incepta",
        5
      ],
      [
        "Tolperis 50mg Tablet",
        "Square",
        5
      ],
      [
        "Tolfen 50mg Tablet",
        "Aristopharma",
        5
      ],
      [
        "Norgesic Tablet",
        "ACME",
        4
      ],
      [
        "Orphena Plus Tablet",
        "Square",
        4
      ],
      [
        "Baclofen 10mg Tablet",
        "Square",
        5
      ],
      [
        "Tizanidine 2mg Tablet",
        "Incepta",
        6
      ]
    ]
  },
  {
    "g": "Omeprazole",
    "p": [
      [
        "Seclo 20mg Capsule",
        "Square",
        6
      ],
      [
        "Seclo 40mg Capsule",
        "Square",
        10
      ],
      [
        "Seclo 40mg IV Injection",
        "Square",
        90
      ],
      [
        "Seclo MUPS 20mg Tablet",
        "Square",
        7
      ],
      [
        "Losectil 20mg Capsule",
        "SK+F",
        6
      ],
      [
        "Losectil 40mg Capsule",
        "SK+F",
        10
      ],
      [
        "Losectil 40mg IV Injection",
        "SK+F",
        90
      ],
      [
        "Proceptin 20mg Capsule",
        "Beximco",
        6
      ],
      [
        "Proceptin 40mg Capsule",
        "Beximco",
        10
      ],
      [
        "Omenix 20mg Capsule",
        "Incepta",
        6
      ],
      [
        "Omenix 40mg Capsule",
        "Incepta",
        10
      ],
      [
        "Xeldrin 20mg Capsule",
        "Aristopharma",
        6
      ],
      [
        "Xeldrin 40mg Capsule",
        "Aristopharma",
        10
      ],
      [
        "Ppi 20mg Capsule",
        "ACME",
        6
      ],
      [
        "Ppi 40mg Capsule",
        "ACME",
        10
      ],
      [
        "Omep 20mg Capsule",
        "Opsonin",
        6
      ],
      [
        "Omep 40mg Capsule",
        "Opsonin",
        10
      ],
      [
        "Cosec 20mg Capsule",
        "Drug International",
        6
      ],
      [
        "Cosent 20mg Capsule",
        "Healthcare",
        6
      ],
      [
        "Omez 20mg Capsule",
        "Renata",
        6
      ],
      [
        "Omez 40mg Capsule",
        "Renata",
        10
      ]
    ]
  },
  {
    "g": "Esomeprazole",
    "p": [
      [
        "Sergel 20mg Capsule",
        "Healthcare",
        7
      ],
      [
        "Sergel 40mg Capsule",
        "Healthcare",
        10
      ],
      [
        "Sergel 40mg IV Injection",
        "Healthcare",
        90
      ],
      [
        "Sergel MUPS 20mg Tablet",
        "Healthcare",
        8
      ],
      [
        "Maxpro 20mg Tablet",
        "Renata",
        7
      ],
      [
        "Maxpro 40mg Tablet",
        "Renata",
        10
      ],
      [
        "Maxpro 20mg Capsule",
        "Renata",
        7
      ],
      [
        "Maxpro 40mg IV Injection",
        "Renata",
        90
      ],
      [
        "Nexum 20mg Capsule",
        "Square",
        7
      ],
      [
        "Nexum 40mg Capsule",
        "Square",
        10
      ],
      [
        "Nexum 40mg IV Injection",
        "Square",
        90
      ],
      [
        "Exium 20mg Capsule",
        "Radiant",
        7.5
      ],
      [
        "Exium 40mg Capsule",
        "Radiant",
        11
      ],
      [
        "Eso 20mg Tablet",
        "Beximco",
        7
      ],
      [
        "Eso 40mg Tablet",
        "Beximco",
        10
      ],
      [
        "Esomep 20mg Capsule",
        "ACME",
        7
      ],
      [
        "Esomep 40mg Capsule",
        "ACME",
        10
      ],
      [
        "Esonix 20mg Tablet",
        "Incepta",
        7
      ],
      [
        "Esonix 40mg Tablet",
        "Incepta",
        10
      ],
      [
        "Esotid 20mg Capsule",
        "Opsonin",
        7
      ],
      [
        "Esotid 40mg Capsule",
        "Opsonin",
        10
      ],
      [
        "Esoral 20mg Tablet",
        "SK+F",
        7
      ],
      [
        "Esoral 40mg Tablet",
        "SK+F",
        10
      ],
      [
        "Esopra 20mg Capsule",
        "Aristopharma",
        7
      ],
      [
        "Esopra 40mg Capsule",
        "Aristopharma",
        10
      ],
      [
        "Esoz 20mg Capsule",
        "Popular",
        7
      ],
      [
        "Esoz 40mg Capsule",
        "Popular",
        10
      ]
    ]
  },
  {
    "g": "Pantoprazole & Rabeprazole & Dexlansoprazole & Vonoprazan",
    "p": [
      [
        "Pantonix 20mg Tablet",
        "Incepta",
        6
      ],
      [
        "Pantonix 40mg Tablet",
        "Incepta",
        9
      ],
      [
        "Pantonix 40mg IV Injection",
        "Incepta",
        90
      ],
      [
        "Pantodac 20mg Tablet",
        "Square",
        6
      ],
      [
        "Pantodac 40mg Tablet",
        "Square",
        9
      ],
      [
        "Pantodac 40mg IV Injection",
        "Square",
        90
      ],
      [
        "Panto 20mg Tablet",
        "Beximco",
        6
      ],
      [
        "Panto 40mg Tablet",
        "Beximco",
        9
      ],
      [
        "Trupan 20mg Tablet",
        "Renata",
        6
      ],
      [
        "Trupan 40mg Tablet",
        "Renata",
        9
      ],
      [
        "Protium 40mg Tablet",
        "Aristopharma",
        9
      ],
      [
        "Finix 20mg Tablet",
        "Opsonin",
        7
      ],
      [
        "Finix 10mg Tablet",
        "Opsonin",
        5
      ],
      [
        "Rabe 20mg Tablet",
        "Square",
        7
      ],
      [
        "Pari 20mg Tablet",
        "Incepta",
        7
      ],
      [
        "Acifix 20mg Tablet",
        "Renata",
        7
      ],
      [
        "Rabeloc 20mg Tablet",
        "Healthcare",
        7
      ],
      [
        "Dexlan 30mg Capsule",
        "Healthcare",
        12
      ],
      [
        "Dexlan 60mg Capsule",
        "Healthcare",
        20
      ],
      [
        "Dexilant 30mg Capsule",
        "Incepta",
        12
      ],
      [
        "Dexilant 60mg Capsule",
        "Incepta",
        20
      ],
      [
        "Dexora 30mg Capsule",
        "Square",
        12
      ],
      [
        "Dexora 60mg Capsule",
        "Square",
        20
      ],
      [
        "Vonolap 10mg Tablet",
        "Incepta",
        12
      ],
      [
        "Vonolap 20mg Tablet",
        "Incepta",
        20
      ],
      [
        "Vono 10mg Tablet",
        "Square",
        12
      ],
      [
        "Vono 20mg Tablet",
        "Square",
        20
      ],
      [
        "Vonopra 20mg Tablet",
        "Healthcare",
        20
      ],
      [
        "Vonozan 20mg Tablet",
        "Beximco",
        20
      ]
    ]
  },
  {
    "g": "Domperidone & Ondansetron & Antacids & GI",
    "p": [
      [
        "Motigut 10mg Tablet",
        "Square",
        3.5
      ],
      [
        "Motigut Suspension 60ml",
        "Square",
        40
      ],
      [
        "Motigut Drops 15ml",
        "Square",
        30
      ],
      [
        "Deflux 10mg Tablet",
        "Beximco",
        3.5
      ],
      [
        "Deflux Suspension 60ml",
        "Beximco",
        40
      ],
      [
        "Omidon 10mg Tablet",
        "Incepta",
        3.5
      ],
      [
        "Omidon Suspension 60ml",
        "Incepta",
        40
      ],
      [
        "Ridon 10mg Tablet",
        "ACME",
        3.5
      ],
      [
        "Emistat 8mg Tablet",
        "Healthcare",
        10
      ],
      [
        "Emistat Injection 8mg",
        "Healthcare",
        35
      ],
      [
        "Onaseron 8mg Tablet",
        "Incepta",
        10
      ],
      [
        "Onaseron Syrup 50ml",
        "Incepta",
        55
      ],
      [
        "Anset 8mg Tablet",
        "Square",
        10
      ],
      [
        "Entacyd Plus Tablet",
        "Square",
        2
      ],
      [
        "Entacyd Plus Suspension 200ml",
        "Square",
        95
      ],
      [
        "Gavisol Suspension 200ml",
        "Incepta",
        220
      ],
      [
        "Gavisol Double Action 200ml",
        "Incepta",
        280
      ],
      [
        "Algicid Suspension 200ml",
        "Square",
        220
      ],
      [
        "Avlocid Plus Suspension 200ml",
        "ACME",
        95
      ],
      [
        "Novelta Suspension 200ml",
        "Healthcare",
        95
      ],
      [
        "Avolac Oral Solution 100ml",
        "Aristopharma",
        130
      ],
      [
        "Avolac Oral Solution 200ml",
        "Aristopharma",
        240
      ],
      [
        "Osmolax Solution 100ml",
        "Square",
        130
      ],
      [
        "Visceralgine 50mg Tablet",
        "Sanofi",
        8
      ],
      [
        "Algin 50mg Tablet",
        "Renata",
        7
      ],
      [
        "Norvis 50mg Tablet",
        "Square",
        7
      ],
      [
        "No-Spa 40mg Tablet",
        "Sanofi",
        5
      ],
      [
        "Meverin SR 200mg Capsule",
        "Incepta",
        10
      ],
      [
        "Orsaline-N Sachet",
        "SMC",
        6
      ],
      [
        "SMC Tasty Saline Sachet",
        "SMC",
        6
      ],
      [
        "Baby Zinc 20mg Tablet",
        "ACME",
        2.5
      ],
      [
        "Zis-DS Syrup 100ml",
        "Square",
        55
      ],
      [
        "Enterogermina 2B Vial",
        "Sanofi",
        55
      ],
      [
        "Probio Capsule",
        "Square",
        20
      ]
    ]
  },
  {
    "g": "Azithromycin",
    "p": [
      [
        "Zimax 500mg Tablet",
        "Square",
        35
      ],
      [
        "Zimax 250mg Capsule",
        "Square",
        22
      ],
      [
        "Zimax Suspension 30ml",
        "Square",
        110
      ],
      [
        "Zimax Suspension 50ml",
        "Square",
        155
      ],
      [
        "Azithrocin 500mg Tablet",
        "Beximco",
        35
      ],
      [
        "Azithrocin Suspension 30ml",
        "Beximco",
        110
      ],
      [
        "Azin 500mg Tablet",
        "ACME",
        35
      ],
      [
        "Azin Suspension 30ml",
        "ACME",
        110
      ],
      [
        "Tridosil 500mg Tablet",
        "Incepta",
        35
      ],
      [
        "Tridosil Suspension 30ml",
        "Incepta",
        110
      ],
      [
        "Zithrin 500mg Tablet",
        "Renata",
        35
      ],
      [
        "Zithrin Suspension 30ml",
        "Renata",
        110
      ],
      [
        "Azith 500mg Tablet",
        "Opsonin",
        35
      ],
      [
        "Azyth 500mg Tablet",
        "SK+F",
        35
      ],
      [
        "Azon 500mg Tablet",
        "Healthcare",
        35
      ],
      [
        "Azithromax 500mg Tablet",
        "Aristopharma",
        35
      ]
    ]
  },
  {
    "g": "Cefixime & Cefuroxime & Cephalosporins",
    "p": [
      [
        "Cef-3 200mg Capsule",
        "Square",
        35
      ],
      [
        "Cef-3 DS 400mg Capsule",
        "Square",
        50
      ],
      [
        "Cef-3 Suspension 50ml",
        "Square",
        190
      ],
      [
        "Cef-3 Drops 21ml",
        "Square",
        100
      ],
      [
        "Rofixim 200mg Capsule",
        "Renata",
        35
      ],
      [
        "Rofixim DS 400mg Capsule",
        "Renata",
        50
      ],
      [
        "Rofixim Suspension 50ml",
        "Renata",
        190
      ],
      [
        "Denvar 200mg Capsule",
        "Incepta",
        35
      ],
      [
        "Denvar DS 400mg Capsule",
        "Incepta",
        50
      ],
      [
        "Denvar Suspension 50ml",
        "Incepta",
        190
      ],
      [
        "Fimax 200mg Capsule",
        "Beximco",
        35
      ],
      [
        "Cefim 200mg Capsule",
        "ACME",
        35
      ],
      [
        "Trixim 200mg Capsule",
        "Aristopharma",
        35
      ],
      [
        "Kilbac 250mg Tablet",
        "Incepta",
        25
      ],
      [
        "Kilbac 500mg Tablet",
        "Incepta",
        45
      ],
      [
        "Kilbac Plus 500/125mg Tablet",
        "Incepta",
        55
      ],
      [
        "Furocef 250mg Tablet",
        "Square",
        25
      ],
      [
        "Furocef 500mg Tablet",
        "Square",
        45
      ],
      [
        "Furocef Suspension 70ml",
        "Square",
        220
      ],
      [
        "Furotil 500mg Tablet",
        "Beximco",
        45
      ],
      [
        "Furotil Plus 500mg Tablet",
        "Beximco",
        55
      ],
      [
        "Cerox-A 500mg Tablet",
        "ACME",
        45
      ],
      [
        "Zinnat 500mg Tablet",
        "Radiant",
        65
      ],
      [
        "Ceftron 1gm IV Injection",
        "Square",
        190
      ],
      [
        "Ceftron 2gm IV Injection",
        "Square",
        320
      ],
      [
        "Oricef 1gm IV Injection",
        "Incepta",
        190
      ],
      [
        "Rofin 1gm IV Injection",
        "Renata",
        190
      ],
      [
        "Vercef 200mg Tablet",
        "Square",
        35
      ],
      [
        "Vanprox 200mg Tablet",
        "Incepta",
        35
      ]
    ]
  },
  {
    "g": "Penicillins, Quinolones & Nitroimidazoles",
    "p": [
      [
        "Moxaclav 625mg Tablet",
        "Square",
        30
      ],
      [
        "Moxaclav 375mg Tablet",
        "Square",
        20
      ],
      [
        "Moxaclav Suspension 100ml",
        "Square",
        190
      ],
      [
        "Fimoxyl Duo 625mg Tablet",
        "Incepta",
        30
      ],
      [
        "Tyclav 625mg Tablet",
        "Beximco",
        30
      ],
      [
        "Augmentin 625mg Tablet",
        "Healthcare",
        45
      ],
      [
        "Moxacil 500mg Capsule",
        "Square",
        7
      ],
      [
        "Moxacil Suspension 100ml",
        "Square",
        70
      ],
      [
        "Fluclox 500mg Capsule",
        "ACME",
        11
      ],
      [
        "Phylopen 500mg Capsule",
        "Square",
        11
      ],
      [
        "Lebac 500mg Capsule",
        "Square",
        15
      ],
      [
        "Ciprocin 500mg Tablet",
        "Square",
        15
      ],
      [
        "Ciprocin 750mg Tablet",
        "Square",
        22
      ],
      [
        "Ciprocin Suspension 60ml",
        "Square",
        100
      ],
      [
        "Neofloxin 500mg Tablet",
        "Beximco",
        15
      ],
      [
        "Trevox 500mg Tablet",
        "Square",
        15
      ],
      [
        "Trevox 750mg Tablet",
        "Square",
        22
      ],
      [
        "Levoxin 500mg Tablet",
        "Beximco",
        15
      ],
      [
        "Levoflox 500mg Tablet",
        "Incepta",
        15
      ],
      [
        "Avelox 400mg Tablet",
        "Radiant",
        60
      ],
      [
        "Moxiflox 400mg Tablet",
        "Incepta",
        45
      ],
      [
        "Filmet 400mg Tablet",
        "Sanofi",
        2
      ],
      [
        "Amodis 400mg Tablet",
        "Square",
        1.7
      ],
      [
        "Flazyl 400mg Tablet",
        "Beximco",
        1.7
      ],
      [
        "Zox 500mg Tablet",
        "Square",
        10
      ],
      [
        "Almex 400mg Tablet",
        "Square",
        5
      ]
    ]
  },
  {
    "g": "Montelukast, Antihistamines & Respiratory",
    "p": [
      [
        "Monas 10mg Tablet",
        "ACME",
        16
      ],
      [
        "Monas 5mg Chewable Tablet",
        "ACME",
        9
      ],
      [
        "Monas 4mg Chewable Tablet",
        "ACME",
        7
      ],
      [
        "Montair 10mg Tablet",
        "Incepta",
        16
      ],
      [
        "M-Kast 10mg Tablet",
        "Square",
        16
      ],
      [
        "Montene 10mg Tablet",
        "Beximco",
        16
      ],
      [
        "Arokast 10mg Tablet",
        "Aristopharma",
        16
      ],
      [
        "Reversair 10mg Tablet",
        "Healthcare",
        16
      ],
      [
        "Fexo 120mg Tablet",
        "Square",
        8
      ],
      [
        "Fexo 180mg Tablet",
        "Square",
        10
      ],
      [
        "Fexo Suspension 50ml",
        "Square",
        65
      ],
      [
        "Fexofast 120mg Tablet",
        "Beximco",
        8
      ],
      [
        "Fenadin 120mg Tablet",
        "Renata",
        8
      ],
      [
        "Telfast 120mg Tablet",
        "Sanofi",
        12
      ],
      [
        "Alatrol 10mg Tablet",
        "Square",
        3
      ],
      [
        "Alatrol Syrup 60ml",
        "Square",
        40
      ],
      [
        "Atrizin 10mg Tablet",
        "Beximco",
        3
      ],
      [
        "Deslor 5mg Tablet",
        "Square",
        4
      ],
      [
        "Rupatrol 10mg Tablet",
        "Square",
        12
      ],
      [
        "Rupa 10mg Tablet",
        "Aristopharma",
        12
      ],
      [
        "Bilasta 20mg Tablet",
        "Incepta",
        15
      ],
      [
        "Histacin 4mg Tablet",
        "Drug International",
        0.5
      ],
      [
        "Doxiva 400mg Tablet",
        "Incepta",
        10
      ],
      [
        "Sultolin Inhaler",
        "Square",
        150
      ],
      [
        "Azmasol Inhaler",
        "Beximco",
        150
      ],
      [
        "Bexitrol-F 25/250 Inhaler",
        "Beximco",
        480
      ],
      [
        "Seretide Accuhaler 250",
        "Healthcare",
        650
      ],
      [
        "Ambrox Syrup 100ml",
        "Square",
        50
      ],
      [
        "Tuska Syrup 100ml",
        "Square",
        65
      ],
      [
        "Adovas Syrup 100ml",
        "Square",
        80
      ],
      [
        "Basok Syrup 100ml",
        "ACME",
        70
      ]
    ]
  },
  {
    "g": "Cardiovascular, Hypertension & Cholesterol",
    "p": [
      [
        "Amdocal 5mg Tablet",
        "Beximco",
        5
      ],
      [
        "Amdocal 10mg Tablet",
        "Beximco",
        8
      ],
      [
        "Amdocal Plus 5/50mg Tablet",
        "Beximco",
        7
      ],
      [
        "Camlodin 5mg Tablet",
        "Square",
        5
      ],
      [
        "Camlodin Plus 5/50mg Tablet",
        "Square",
        7
      ],
      [
        "Norvasc 5mg Tablet",
        "Radiant",
        10
      ],
      [
        "Olmesan 20mg Tablet",
        "Square",
        10
      ],
      [
        "Olmesan Plus 20/12.5mg Tablet",
        "Square",
        12
      ],
      [
        "Osartan 50mg Tablet",
        "Incepta",
        8
      ],
      [
        "Losart 50mg Tablet",
        "Square",
        8
      ],
      [
        "Angilock 50mg Tablet",
        "Square",
        8
      ],
      [
        "Telma 40mg Tablet",
        "Incepta",
        12
      ],
      [
        "Telsan 40mg Tablet",
        "Square",
        12
      ],
      [
        "Micardis 40mg Tablet",
        "Healthcare",
        22
      ],
      [
        "Bislol 2.5mg Tablet",
        "Square",
        6
      ],
      [
        "Bislol 5mg Tablet",
        "Square",
        10
      ],
      [
        "Concor 2.5mg Tablet",
        "Healthcare",
        10
      ],
      [
        "Concor 5mg Tablet",
        "Healthcare",
        15
      ],
      [
        "Atova 10mg Tablet",
        "Square",
        10
      ],
      [
        "Atova 20mg Tablet",
        "Square",
        18
      ],
      [
        "Rosuva 5mg Tablet",
        "Square",
        12
      ],
      [
        "Rosuva 10mg Tablet",
        "Square",
        20
      ],
      [
        "Crestor 10mg Tablet",
        "Healthcare",
        35
      ],
      [
        "Clopid 75mg Tablet",
        "Square",
        10
      ],
      [
        "Clopid Plus 75/75mg Tablet",
        "Square",
        12
      ],
      [
        "Noklot 75mg Tablet",
        "Incepta",
        10
      ],
      [
        "Ecosprin 75mg Tablet",
        "ACME",
        0.8
      ],
      [
        "Lasix 40mg Tablet",
        "Sanofi",
        1.5
      ],
      [
        "Lasilactone 50mg Tablet",
        "Sanofi",
        7
      ],
      [
        "Frulac 20/50mg Tablet",
        "Square",
        5
      ],
      [
        "Rivarox 10mg Tablet",
        "Incepta",
        25
      ],
      [
        "Nitromint 2.6mg Tablet",
        "Beximco",
        6
      ]
    ]
  },
  {
    "g": "Antidiabetics & Insulin",
    "p": [
      [
        "Comet 500mg Tablet",
        "Square",
        4
      ],
      [
        "Comet 850mg Tablet",
        "Square",
        6
      ],
      [
        "Comet XR 500mg Tablet",
        "Square",
        5
      ],
      [
        "Informet 500mg Tablet",
        "Incepta",
        4
      ],
      [
        "Glucophage 500mg Tablet",
        "Healthcare",
        5
      ],
      [
        "Secrin 2mg Tablet",
        "Square",
        10
      ],
      [
        "Amaryl 2mg Tablet",
        "Sanofi",
        18
      ],
      [
        "Diamicron MR 30mg Tablet",
        "Incepta",
        14
      ],
      [
        "Diamicron MR 60mg Tablet",
        "Incepta",
        24
      ],
      [
        "Comprid 80mg Tablet",
        "Square",
        6
      ],
      [
        "Janumet 50/500mg Tablet",
        "Square",
        30
      ],
      [
        "Siglimet 50/500mg Tablet",
        "Incepta",
        22
      ],
      [
        "Vildaglipt Plus 50/500mg Tablet",
        "Square",
        18
      ],
      [
        "Galvus Met 50/500mg Tablet",
        "Novartis",
        38
      ],
      [
        "Jardiance 10mg Tablet",
        "Incepta",
        45
      ],
      [
        "Empagli 10mg Tablet",
        "Square",
        25
      ],
      [
        "Linax 5mg Tablet",
        "Incepta",
        18
      ],
      [
        "Linax Plus 2.5/500mg Tablet",
        "Incepta",
        20
      ],
      [
        "Trajenta 5mg Tablet",
        "Healthcare",
        35
      ],
      [
        "Dapaglif 10mg Tablet",
        "Square",
        25
      ],
      [
        "Mixtard 30 HM Penfill 3ml",
        "Novo Nordisk",
        420
      ],
      [
        "Lantus SoloStar Pen 3ml",
        "Sanofi",
        980
      ],
      [
        "Humulin 70/30 Cartridge",
        "Eli Lilly",
        420
      ]
    ]
  },
  {
    "g": "Vitamins, Calcium, Iron & Supplements",
    "p": [
      [
        "Calbo-D Tablet",
        "Square",
        8
      ],
      [
        "Calbo-500 Tablet",
        "Square",
        5
      ],
      [
        "Ostocal-D Tablet",
        "Incepta",
        8
      ],
      [
        "Ostocal-DX Tablet",
        "Incepta",
        10
      ],
      [
        "Coralcal-D Tablet",
        "Radiant",
        10
      ],
      [
        "Coralcal-DX Tablet",
        "Radiant",
        13
      ],
      [
        "Ical-D Tablet",
        "Beximco",
        8
      ],
      [
        "Calcin-D Tablet",
        "ACME",
        8
      ],
      [
        "Aristocal-D Tablet",
        "Aristopharma",
        8
      ],
      [
        "Neuro-B Tablet",
        "Square",
        10
      ],
      [
        "Neuro-B Injection",
        "Square",
        28
      ],
      [
        "Neobion Tablet",
        "Incepta",
        10
      ],
      [
        "B-50 Forte Tablet",
        "Beximco",
        10
      ],
      [
        "Bicozin Tablet",
        "Square",
        4
      ],
      [
        "Bicozin Syrup 100ml",
        "Square",
        65
      ],
      [
        "Bicozin Syrup 200ml",
        "Square",
        110
      ],
      [
        "Filwel Gold Tablet",
        "Square",
        10
      ],
      [
        "Filwel Kids Syrup 100ml",
        "Square",
        95
      ],
      [
        "Bextram Gold Tablet",
        "Beximco",
        10
      ],
      [
        "Ceevit 250mg Chewable Tablet",
        "Square",
        1.9
      ],
      [
        "Ceevit DS 500mg Tablet",
        "Square",
        3.5
      ],
      [
        "E-Cap 400IU Capsule",
        "Drug International",
        7
      ],
      [
        "D-Rise 20000IU Capsule",
        "Incepta",
        25
      ],
      [
        "D-Rise 40000IU Capsule",
        "Incepta",
        45
      ],
      [
        "Zif-CI Capsule",
        "Square",
        4
      ],
      [
        "Irofol-CI Capsule",
        "Incepta",
        4
      ],
      [
        "Fefol-CI Capsule",
        "Beximco",
        4
      ]
    ]
  },
  {
    "g": "Neurology, Psychiatry, Dermatology, Eye & Urology",
    "p": [
      [
        "Rivotril 0.5mg Tablet",
        "Radiant",
        9
      ],
      [
        "Rivotril 2mg Tablet",
        "Radiant",
        15
      ],
      [
        "Clonatril 0.5mg Tablet",
        "Incepta",
        6
      ],
      [
        "Pase 0.5mg Tablet",
        "Square",
        6
      ],
      [
        "Lexotanil 3mg Tablet",
        "Radiant",
        9
      ],
      [
        "Sedil 5mg Tablet",
        "Square",
        1
      ],
      [
        "Neurogen 75mg Capsule",
        "Square",
        16
      ],
      [
        "Pregaba 75mg Capsule",
        "Incepta",
        16
      ],
      [
        "Lyrica 75mg Capsule",
        "Radiant",
        35
      ],
      [
        "Tryptin 10mg Tablet",
        "Square",
        2
      ],
      [
        "Escita 10mg Tablet",
        "Square",
        12
      ],
      [
        "Betaserc 16mg Tablet",
        "Incepta",
        12
      ],
      [
        "Anxfree Tablet",
        "Square",
        5
      ],
      [
        "Melixol Tablet",
        "Square",
        5
      ],
      [
        "Deanxit Tablet",
        "Renata",
        6
      ],
      [
        "Flugal 50mg Capsule",
        "Square",
        10
      ],
      [
        "Flugal 150mg Capsule",
        "Square",
        22
      ],
      [
        "Omastin 150mg Capsule",
        "Incepta",
        22
      ],
      [
        "Itracon 100mg Capsule",
        "Square",
        20
      ],
      [
        "Terbifin 250mg Tablet",
        "Square",
        25
      ],
      [
        "Fungidal HC Cream 15gm",
        "Square",
        55
      ],
      [
        "Dermasol Cream 15gm",
        "Beximco",
        45
      ],
      [
        "Betameson-N Cream 15gm",
        "Square",
        40
      ],
      [
        "Mupirocin Ointment 10gm",
        "Square",
        130
      ],
      [
        "Burnasil Cream 25gm",
        "Square",
        50
      ],
      [
        "Permethrin 5% Cream 30gm",
        "Square",
        55
      ],
      [
        "Select Plus Shampoo 100ml",
        "Incepta",
        220
      ],
      [
        "Aristomox Eye Drops 5ml",
        "Aristopharma",
        100
      ],
      [
        "Tearfresh Eye Drops 10ml",
        "Aristopharma",
        130
      ],
      [
        "Otrivin Nasal Drops 10ml",
        "Novartis",
        75
      ],
      [
        "Antazol Nasal Drops 15ml",
        "Square",
        22
      ],
      [
        "Uromax 0.4mg Capsule",
        "Square",
        14
      ],
      [
        "Tamsulin 0.4mg Capsule",
        "Incepta",
        14
      ],
      [
        "Thyrox 50mcg Tablet",
        "Renata",
        2.5
      ],
      [
        "Thyrox 25mcg Tablet",
        "Renata",
        2
      ],
      [
        "Normens 5mg Tablet",
        "Renata",
        7
      ],
      [
        "Xamic 500mg Capsule",
        "Square",
        22
      ],
      [
        "Femicon Oral Pill",
        "SMC",
        40
      ],
      [
        "Emcon 1 Tablet",
        "Renata",
        65
      ]
    ]
  }
];

// Complete Bangladeshi Market Molecules, Strengths & Dosage Forms
const EXTRA_GENERIC_PACKS: Array<[string, string, number]> = [
  [
    "Paracetamol 500mg Tablet",
    "Paracetamol",
    1.2
  ],
  [
    "Paracetamol 665mg XR Tablet",
    "Paracetamol",
    2
  ],
  [
    "Paracetamol 1000mg Tablet",
    "Paracetamol",
    2.25
  ],
  [
    "Paracetamol + Caffeine 500/65mg Tablet",
    "Paracetamol + Caffeine",
    2.5
  ],
  [
    "Paracetamol 120mg/5ml Syrup 60ml",
    "Paracetamol",
    35
  ],
  [
    "Paracetamol 80mg/ml Paediatric Drops 15ml",
    "Paracetamol",
    25
  ],
  [
    "Paracetamol 125mg Suppository",
    "Paracetamol",
    7
  ],
  [
    "Paracetamol 250mg Suppository",
    "Paracetamol",
    10
  ],
  [
    "Paracetamol 500mg Suppository",
    "Paracetamol",
    15
  ],
  [
    "Aceclofenac 100mg Tablet",
    "Aceclofenac",
    4.5
  ],
  [
    "Aceclofenac 200mg SR Tablet",
    "Aceclofenac",
    9
  ],
  [
    "Diclofenac Sodium 50mg Tablet",
    "Diclofenac Sodium",
    1.5
  ],
  [
    "Diclofenac Sodium 100mg SR Tablet",
    "Diclofenac Sodium",
    4
  ],
  [
    "Diclofenac Sodium 75mg/3ml Injection",
    "Diclofenac Sodium",
    22
  ],
  [
    "Diclofenac Diethylamine 1% Gel 30gm",
    "Diclofenac Sodium",
    65
  ],
  [
    "Diclofenac Sodium 50mg Suppository",
    "Diclofenac Sodium",
    12
  ],
  [
    "Ketorolac 10mg Tablet",
    "Ketorolac Tromethamine",
    12
  ],
  [
    "Ketorolac 30mg/ml Injection",
    "Ketorolac Tromethamine",
    55
  ],
  [
    "Naproxen 250mg Tablet",
    "Naproxen",
    4
  ],
  [
    "Naproxen 500mg Tablet",
    "Naproxen",
    7.5
  ],
  [
    "Naproxen + Esomeprazole 375/20mg Tablet",
    "Naproxen + Esomeprazole",
    10
  ],
  [
    "Naproxen + Esomeprazole 500/20mg Tablet",
    "Naproxen + Esomeprazole",
    12
  ],
  [
    "Etoricoxib 60mg Tablet",
    "Etoricoxib",
    8
  ],
  [
    "Etoricoxib 90mg Tablet",
    "Etoricoxib",
    12
  ],
  [
    "Etoricoxib 120mg Tablet",
    "Etoricoxib",
    15
  ],
  [
    "Ibuprofen 400mg Tablet",
    "Ibuprofen",
    1.6
  ],
  [
    "Ibuprofen 200mg Tablet",
    "Ibuprofen",
    1
  ],
  [
    "Ibuprofen 100mg/5ml Suspension 100ml",
    "Ibuprofen",
    45
  ],
  [
    "Dexibuprofen 300mg Tablet",
    "Dexibuprofen",
    6
  ],
  [
    "Dexketoprofen 25mg Tablet",
    "Dexketoprofen",
    10
  ],
  [
    "Indomethacin 25mg Capsule",
    "Indomethacin",
    1.5
  ],
  [
    "Indomethacin 75mg SR Capsule",
    "Indomethacin",
    4.5
  ],
  [
    "Meloxicam 7.5mg Tablet",
    "Meloxicam",
    4
  ],
  [
    "Meloxicam 15mg Tablet",
    "Meloxicam",
    7
  ],
  [
    "Piroxicam 20mg Capsule",
    "Piroxicam",
    3
  ],
  [
    "Tenoxicam 20mg Tablet",
    "Tenoxicam",
    8
  ],
  [
    "Mefenamic Acid 500mg Tablet",
    "Mefenamic Acid",
    3.5
  ],
  [
    "Tramadol 50mg Capsule",
    "Tramadol",
    6
  ],
  [
    "Tramadol + Paracetamol 37.5/325mg Tablet",
    "Tramadol + Paracetamol",
    8
  ],
  [
    "Tolperisone 50mg Tablet",
    "Tolperisone",
    5
  ],
  [
    "Tolperisone 150mg SR Tablet",
    "Tolperisone",
    12
  ],
  [
    "Tizanidine 2mg Tablet",
    "Tizanidine",
    6
  ],
  [
    "Baclofen 10mg Tablet",
    "Baclofen",
    5
  ],
  [
    "Orphenadrine + Paracetamol Tablet",
    "Orphenadrine + Paracetamol",
    4
  ],
  [
    "Thiocolchicoside 4mg Capsule",
    "Thiocolchicoside",
    14
  ],
  [
    "Diacerein 50mg Capsule",
    "Diacerein",
    12
  ],
  [
    "Glucosamine + Chondroitin 750/600mg Tablet",
    "Glucosamine + Chondroitin",
    18
  ],
  [
    "Febuxostat 40mg Tablet",
    "Febuxostat",
    12
  ],
  [
    "Omeprazole 20mg Capsule",
    "Omeprazole",
    6
  ],
  [
    "Omeprazole 40mg Capsule",
    "Omeprazole",
    10
  ],
  [
    "Omeprazole 40mg IV Injection",
    "Omeprazole",
    90
  ],
  [
    "Esomeprazole 20mg Capsule",
    "Esomeprazole",
    7
  ],
  [
    "Esomeprazole 40mg Capsule",
    "Esomeprazole",
    10
  ],
  [
    "Esomeprazole 20mg MUPS Tablet",
    "Esomeprazole",
    8
  ],
  [
    "Esomeprazole 40mg MUPS Tablet",
    "Esomeprazole",
    12
  ],
  [
    "Esomeprazole 40mg IV Injection",
    "Esomeprazole",
    90
  ],
  [
    "Pantoprazole 20mg Tablet",
    "Pantoprazole",
    6
  ],
  [
    "Pantoprazole 40mg Tablet",
    "Pantoprazole",
    9
  ],
  [
    "Pantoprazole 40mg IV Injection",
    "Pantoprazole",
    90
  ],
  [
    "Rabeprazole 10mg Tablet",
    "Rabeprazole",
    5
  ],
  [
    "Rabeprazole 20mg Tablet",
    "Rabeprazole",
    7
  ],
  [
    "Lansoprazole 15mg Capsule",
    "Lansoprazole",
    5
  ],
  [
    "Lansoprazole 30mg Capsule",
    "Lansoprazole",
    8
  ],
  [
    "Dexlansoprazole 30mg Capsule",
    "Dexlansoprazole",
    12
  ],
  [
    "Dexlansoprazole 60mg Capsule",
    "Dexlansoprazole",
    20
  ],
  [
    "Vonoprazan 10mg Tablet",
    "Vonoprazan",
    12
  ],
  [
    "Vonoprazan 20mg Tablet",
    "Vonoprazan",
    20
  ],
  [
    "Famotidine 20mg Tablet",
    "Famotidine",
    2.5
  ],
  [
    "Famotidine 40mg Tablet",
    "Famotidine",
    4.5
  ],
  [
    "Domperidone 10mg Tablet",
    "Domperidone",
    3.5
  ],
  [
    "Domperidone 5mg/5ml Suspension 60ml",
    "Domperidone",
    40
  ],
  [
    "Domperidone 5mg/ml Paediatric Drops 15ml",
    "Domperidone",
    30
  ],
  [
    "Itopride 50mg Tablet",
    "Itopride",
    6
  ],
  [
    "Mosapride 5mg Tablet",
    "Mosapride",
    6
  ],
  [
    "Ondansetron 4mg Tablet",
    "Ondansetron",
    6
  ],
  [
    "Ondansetron 8mg Tablet",
    "Ondansetron",
    10
  ],
  [
    "Ondansetron 4mg/5ml Oral Solution 50ml",
    "Ondansetron",
    55
  ],
  [
    "Ondansetron 8mg/4ml Injection",
    "Ondansetron",
    35
  ],
  [
    "Palonosetron 0.5mg Tablet",
    "Palonosetron",
    15
  ],
  [
    "Metoclopramide 10mg Tablet",
    "Metoclopramide",
    1
  ],
  [
    "Antacid Plus Chewable Tablet",
    "Aluminium + Magnesium Hydroxide + Simethicone",
    2
  ],
  [
    "Antacid Plus Suspension 200ml",
    "Aluminium + Magnesium Hydroxide + Simethicone",
    95
  ],
  [
    "Sodium Alginate + Bicarbonate Suspension 200ml",
    "Alginic Acid + Antacid",
    220
  ],
  [
    "Magaldrate + Simethicone Suspension 200ml",
    "Magaldrate + Simethicone",
    120
  ],
  [
    "Simethicone 67mg/ml Paediatric Drops 15ml",
    "Simethicone",
    40
  ],
  [
    "Tiemonium Methylsulphate 50mg Tablet",
    "Tiemonium Methylsulphate",
    7
  ],
  [
    "Tiemonium Methylsulphate 5mg/2ml Injection",
    "Tiemonium Methylsulphate",
    40
  ],
  [
    "Tiemonium Methylsulphate 10mg/5ml Syrup 100ml",
    "Tiemonium Methylsulphate",
    90
  ],
  [
    "Drotaverine 40mg Tablet",
    "Drotaverine",
    4.5
  ],
  [
    "Drotaverine 80mg DS Tablet",
    "Drotaverine",
    7.5
  ],
  [
    "Hyoscine Butylbromide 10mg Tablet",
    "Hyoscine Butylbromide",
    3.5
  ],
  [
    "Mebeverine 135mg Tablet",
    "Mebeverine",
    6
  ],
  [
    "Mebeverine 200mg SR Capsule",
    "Mebeverine",
    10
  ],
  [
    "Lactulose 3.35gm/5ml Solution 100ml",
    "Lactulose",
    130
  ],
  [
    "Lactulose 3.35gm/5ml Solution 200ml",
    "Lactulose",
    240
  ],
  [
    "Bisacodyl 5mg Tablet",
    "Bisacodyl",
    1.5
  ],
  [
    "Loperamide 2mg Capsule",
    "Loperamide",
    1.5
  ],
  [
    "Racecadotril 100mg Capsule",
    "Racecadotril",
    15
  ],
  [
    "Zinc Sulfate 20mg Dispersible Tablet",
    "Zinc Sulfate",
    2.5
  ],
  [
    "Zinc Sulfate 10mg/5ml Syrup 100ml",
    "Zinc Sulfate",
    55
  ],
  [
    "Azithromycin 250mg Capsule",
    "Azithromycin",
    22
  ],
  [
    "Azithromycin 500mg Tablet",
    "Azithromycin",
    35
  ],
  [
    "Azithromycin 200mg/5ml Suspension 30ml",
    "Azithromycin",
    110
  ],
  [
    "Azithromycin 200mg/5ml Suspension 50ml",
    "Azithromycin",
    155
  ],
  [
    "Clarithromycin 250mg Tablet",
    "Clarithromycin",
    18
  ],
  [
    "Clarithromycin 500mg Tablet",
    "Clarithromycin",
    32
  ],
  [
    "Erythromycin 500mg Tablet",
    "Erythromycin",
    8
  ],
  [
    "Erythromycin 125mg/5ml Suspension 100ml",
    "Erythromycin",
    75
  ],
  [
    "Roxithromycin 150mg Tablet",
    "Roxithromycin",
    8
  ],
  [
    "Cefixime 200mg Capsule",
    "Cefixime",
    35
  ],
  [
    "Cefixime 400mg Capsule",
    "Cefixime",
    50
  ],
  [
    "Cefixime 100mg/5ml Suspension 30ml",
    "Cefixime",
    130
  ],
  [
    "Cefixime 100mg/5ml Suspension 50ml",
    "Cefixime",
    190
  ],
  [
    "Cefixime 25mg/ml Paediatric Drops 21ml",
    "Cefixime",
    100
  ],
  [
    "Cefuroxime 250mg Tablet",
    "Cefuroxime",
    25
  ],
  [
    "Cefuroxime 500mg Tablet",
    "Cefuroxime",
    45
  ],
  [
    "Cefuroxime 125mg/5ml Suspension 70ml",
    "Cefuroxime",
    220
  ],
  [
    "Cefuroxime + Clavulanic Acid 250/62.5mg Tablet",
    "Cefuroxime + Clavulanic Acid",
    32
  ],
  [
    "Cefuroxime + Clavulanic Acid 500/125mg Tablet",
    "Cefuroxime + Clavulanic Acid",
    55
  ],
  [
    "Cefpodoxime 100mg Tablet",
    "Cefpodoxime Proxetil",
    20
  ],
  [
    "Cefpodoxime 200mg Tablet",
    "Cefpodoxime Proxetil",
    35
  ],
  [
    "Cefpodoxime 40mg/5ml Suspension 50ml",
    "Cefpodoxime Proxetil",
    120
  ],
  [
    "Cefpodoxime + Clavulanic Acid 200/125mg Tablet",
    "Cefpodoxime + Clavulanic Acid",
    45
  ],
  [
    "Cefaclor 500mg Capsule",
    "Cefaclor",
    28
  ],
  [
    "Cefaclor 125mg/5ml Suspension 100ml",
    "Cefaclor",
    170
  ],
  [
    "Cefdinir 300mg Capsule",
    "Cefdinir",
    35
  ],
  [
    "Cephalexin 500mg Capsule",
    "Cephalexin",
    14
  ],
  [
    "Cephalexin 125mg/5ml Suspension 100ml",
    "Cephalexin",
    95
  ],
  [
    "Cephradine 500mg Capsule",
    "Cephradine",
    15
  ],
  [
    "Cephradine 250mg Capsule",
    "Cephradine",
    8
  ],
  [
    "Cephradine 125mg/5ml Suspension 100ml",
    "Cephradine",
    130
  ],
  [
    "Ceftriaxone 500mg IM/IV Injection",
    "Ceftriaxone",
    110
  ],
  [
    "Ceftriaxone 1gm IV Injection",
    "Ceftriaxone",
    190
  ],
  [
    "Ceftriaxone 2gm IV Injection",
    "Ceftriaxone",
    320
  ],
  [
    "Cefotaxime 1gm IV Injection",
    "Cefotaxime",
    110
  ],
  [
    "Ceftazidime 1gm IV Injection",
    "Ceftazidime",
    220
  ],
  [
    "Cefepime 1gm IV Injection",
    "Cefepime",
    350
  ],
  [
    "Meropenem 500mg IV Injection",
    "Meropenem",
    650
  ],
  [
    "Meropenem 1gm IV Injection",
    "Meropenem",
    1150
  ],
  [
    "Amoxicillin 250mg Capsule",
    "Amoxicillin",
    4
  ],
  [
    "Amoxicillin 500mg Capsule",
    "Amoxicillin",
    7
  ],
  [
    "Amoxicillin 125mg/5ml Suspension 100ml",
    "Amoxicillin",
    70
  ],
  [
    "Amoxicillin 125mg/1.25ml Drops 15ml",
    "Amoxicillin",
    45
  ],
  [
    "Amoxicillin + Clavulanic Acid 375mg Tablet",
    "Amoxicillin + Clavulanic Acid",
    20
  ],
  [
    "Amoxicillin + Clavulanic Acid 625mg Tablet",
    "Amoxicillin + Clavulanic Acid",
    30
  ],
  [
    "Amoxicillin + Clavulanic Acid 1000mg Tablet",
    "Amoxicillin + Clavulanic Acid",
    42
  ],
  [
    "Amoxicillin + Clavulanic Acid 156mg/5ml Suspension 100ml",
    "Amoxicillin + Clavulanic Acid",
    190
  ],
  [
    "Flucloxacillin 250mg Capsule",
    "Flucloxacillin",
    6
  ],
  [
    "Flucloxacillin 500mg Capsule",
    "Flucloxacillin",
    11
  ],
  [
    "Flucloxacillin 125mg/5ml Suspension 100ml",
    "Flucloxacillin",
    95
  ],
  [
    "Phenoxymethyl Penicillin 250mg Tablet",
    "Penicillin V",
    3
  ],
  [
    "Ciprofloxacin 250mg Tablet",
    "Ciprofloxacin",
    9
  ],
  [
    "Ciprofloxacin 500mg Tablet",
    "Ciprofloxacin",
    15
  ],
  [
    "Ciprofloxacin 750mg Tablet",
    "Ciprofloxacin",
    22
  ],
  [
    "Ciprofloxacin 250mg/5ml Suspension 60ml",
    "Ciprofloxacin",
    100
  ],
  [
    "Levofloxacin 500mg Tablet",
    "Levofloxacin",
    15
  ],
  [
    "Levofloxacin 750mg Tablet",
    "Levofloxacin",
    22
  ],
  [
    "Moxifloxacin 400mg Tablet",
    "Moxifloxacin",
    45
  ],
  [
    "Ofloxacin 200mg Tablet",
    "Ofloxacin",
    7
  ],
  [
    "Gemifloxacin 320mg Tablet",
    "Gemifloxacin",
    40
  ],
  [
    "Doxycycline 100mg Capsule",
    "Doxycycline",
    2.5
  ],
  [
    "Tetracycline 500mg Capsule",
    "Tetracycline",
    3
  ],
  [
    "Minocycline 100mg Capsule",
    "Minocycline",
    15
  ],
  [
    "Metronidazole 400mg Tablet",
    "Metronidazole",
    1.7
  ],
  [
    "Metronidazole 200mg/5ml Suspension 60ml",
    "Metronidazole",
    35
  ],
  [
    "Metronidazole 500mg/100ml IV Infusion",
    "Metronidazole",
    65
  ],
  [
    "Ornidazole 500mg Tablet",
    "Ornidazole",
    8
  ],
  [
    "Secnidazole 1000mg Tablet",
    "Secnidazole",
    18
  ],
  [
    "Tinidazole 500mg Tablet",
    "Tinidazole",
    3.5
  ],
  [
    "Nitazoxanide 500mg Tablet",
    "Nitazoxanide",
    10
  ],
  [
    "Nitazoxanide 100mg/5ml Suspension 30ml",
    "Nitazoxanide",
    45
  ],
  [
    "Albendazole 400mg Tablet",
    "Albendazole",
    5
  ],
  [
    "Albendazole 200mg/5ml Suspension 10ml",
    "Albendazole",
    22
  ],
  [
    "Mebendazole 100mg Tablet",
    "Mebendazole",
    1.5
  ],
  [
    "Linezolid 600mg Tablet",
    "Linezolid",
    55
  ],
  [
    "Nitrofurantoin 100mg SR Capsule",
    "Nitrofurantoin",
    8
  ],
  [
    "Montelukast 4mg Chewable Tablet",
    "Montelukast",
    7
  ],
  [
    "Montelukast 5mg Chewable Tablet",
    "Montelukast",
    9
  ],
  [
    "Montelukast 10mg Tablet",
    "Montelukast",
    16
  ],
  [
    "Fexofenadine 60mg Tablet",
    "Fexofenadine",
    5
  ],
  [
    "Fexofenadine 120mg Tablet",
    "Fexofenadine",
    8
  ],
  [
    "Fexofenadine 180mg Tablet",
    "Fexofenadine",
    10
  ],
  [
    "Fexofenadine 30mg/5ml Suspension 50ml",
    "Fexofenadine",
    65
  ],
  [
    "Cetirizine 10mg Tablet",
    "Cetirizine",
    3
  ],
  [
    "Cetirizine 5mg/5ml Syrup 60ml",
    "Cetirizine",
    40
  ],
  [
    "Cetirizine 10mg/ml Paediatric Drops 15ml",
    "Cetirizine",
    30
  ],
  [
    "Levocetirizine 5mg Tablet",
    "Levocetirizine",
    3.5
  ],
  [
    "Desloratadine 5mg Tablet",
    "Desloratadine",
    4
  ],
  [
    "Desloratadine 2.5mg/5ml Syrup 60ml",
    "Desloratadine",
    45
  ],
  [
    "Loratadine 10mg Tablet",
    "Loratadine",
    3
  ],
  [
    "Rupatadine 10mg Tablet",
    "Rupatadine",
    12
  ],
  [
    "Rupatadine 5mg/5ml Oral Solution 60ml",
    "Rupatadine",
    95
  ],
  [
    "Bilastine 20mg Tablet",
    "Bilastine",
    15
  ],
  [
    "Ebastine 10mg Tablet",
    "Ebastine",
    8
  ],
  [
    "Ketotifen 1mg Tablet",
    "Ketotifen",
    2.5
  ],
  [
    "Ketotifen 1mg/5ml Syrup 100ml",
    "Ketotifen",
    50
  ],
  [
    "Chlorpheniramine 4mg Tablet",
    "Chlorpheniramine",
    0.5
  ],
  [
    "Chlorpheniramine 2mg/5ml Syrup 100ml",
    "Chlorpheniramine",
    25
  ],
  [
    "Hydroxyzine 25mg Tablet",
    "Hydroxyzine",
    3
  ],
  [
    "Doxophylline 200mg Tablet",
    "Doxophylline",
    6
  ],
  [
    "Doxophylline 400mg Tablet",
    "Doxophylline",
    10
  ],
  [
    "Doxophylline 100mg/5ml Syrup 100ml",
    "Doxophylline",
    90
  ],
  [
    "Theophylline 200mg SR Tablet",
    "Theophylline",
    2.5
  ],
  [
    "Salbutamol 2mg Tablet",
    "Salbutamol",
    0.5
  ],
  [
    "Salbutamol 4mg Tablet",
    "Salbutamol",
    0.8
  ],
  [
    "Salbutamol 2mg/5ml Syrup 100ml",
    "Salbutamol",
    35
  ],
  [
    "Salbutamol 100mcg Inhaler",
    "Salbutamol",
    150
  ],
  [
    "Salbutamol 5mg/ml Nebuliser Solution",
    "Salbutamol",
    20
  ],
  [
    "Levosalbutamol 2mg Tablet",
    "Levosalbutamol",
    2
  ],
  [
    "Levosalbutamol 1mg/5ml Syrup 100ml",
    "Levosalbutamol",
    55
  ],
  [
    "Ipratropium + Salbutamol Nebuliser Solution",
    "Ipratropium + Salbutamol",
    25
  ],
  [
    "Budesonide 0.5mg/2ml Nebuliser Suspension",
    "Budesonide",
    45
  ],
  [
    "Salmeterol + Fluticasone 25/125mcg Inhaler",
    "Salmeterol + Fluticasone",
    380
  ],
  [
    "Salmeterol + Fluticasone 25/250mcg Inhaler",
    "Salmeterol + Fluticasone",
    480
  ],
  [
    "Formoterol + Budesonide 6/200mcg Inhaler",
    "Formoterol + Budesonide",
    450
  ],
  [
    "Tiotropium 18mcg Rotacap",
    "Tiotropium",
    15
  ],
  [
    "Ambroxol 75mg SR Capsule",
    "Ambroxol",
    6
  ],
  [
    "Ambroxol 15mg/5ml Syrup 100ml",
    "Ambroxol",
    50
  ],
  [
    "Ambroxol 7.5mg/ml Drops 15ml",
    "Ambroxol",
    35
  ],
  [
    "Bromhexine 8mg Tablet",
    "Bromhexine",
    2
  ],
  [
    "Bromhexine 4mg/5ml Syrup 100ml",
    "Bromhexine",
    45
  ],
  [
    "Butamirate Citrate 50mg SR Tablet",
    "Butamirate Citrate",
    10
  ],
  [
    "Butamirate Citrate 7.5mg/5ml Syrup 100ml",
    "Butamirate Citrate",
    90
  ],
  [
    "Dextromethorphan + Pseudoephedrine Syrup 100ml",
    "Dextromethorphan + Pseudoephedrine",
    65
  ],
  [
    "Guaifenesin + Levomenthol Syrup 100ml",
    "Guaifenesin + Levomenthol",
    65
  ],
  [
    "Adhatoda Vasica (Basok) Herbal Syrup 100ml",
    "Adhatoda Vasica",
    75
  ],
  [
    "Amlodipine 5mg Tablet",
    "Amlodipine",
    5
  ],
  [
    "Amlodipine 10mg Tablet",
    "Amlodipine",
    8
  ],
  [
    "Amlodipine + Atenolol 5/50mg Tablet",
    "Amlodipine + Atenolol",
    7
  ],
  [
    "Amlodipine + Olmesartan 5/20mg Tablet",
    "Amlodipine + Olmesartan",
    14
  ],
  [
    "Amlodipine + Telmisartan 5/40mg Tablet",
    "Amlodipine + Telmisartan",
    14
  ],
  [
    "Amlodipine + Valsartan 5/80mg Tablet",
    "Amlodipine + Valsartan",
    15
  ],
  [
    "Amlodipine + Benazepril 5/10mg Capsule",
    "Amlodipine + Benazepril",
    10
  ],
  [
    "Losartan Potassium 25mg Tablet",
    "Losartan Potassium",
    5
  ],
  [
    "Losartan Potassium 50mg Tablet",
    "Losartan Potassium",
    8
  ],
  [
    "Losartan + Hydrochlorothiazide 50/12.5mg Tablet",
    "Losartan + HCTZ",
    10
  ],
  [
    "Olmesartan 20mg Tablet",
    "Olmesartan Medoxomil",
    10
  ],
  [
    "Olmesartan 40mg Tablet",
    "Olmesartan Medoxomil",
    18
  ],
  [
    "Olmesartan + Hydrochlorothiazide 20/12.5mg Tablet",
    "Olmesartan + HCTZ",
    12
  ],
  [
    "Telmisartan 40mg Tablet",
    "Telmisartan",
    12
  ],
  [
    "Telmisartan 80mg Tablet",
    "Telmisartan",
    20
  ],
  [
    "Telmisartan + Hydrochlorothiazide 40/12.5mg Tablet",
    "Telmisartan + HCTZ",
    14
  ],
  [
    "Valsartan 80mg Tablet",
    "Valsartan",
    12
  ],
  [
    "Valsartan 160mg Tablet",
    "Valsartan",
    20
  ],
  [
    "Irbesartan 150mg Tablet",
    "Irbesartan",
    12
  ],
  [
    "Candesartan 8mg Tablet",
    "Candesartan",
    10
  ],
  [
    "Ramipril 2.5mg Tablet",
    "Ramipril",
    5
  ],
  [
    "Ramipril 5mg Tablet",
    "Ramipril",
    8
  ],
  [
    "Lisinopril 5mg Tablet",
    "Lisinopril",
    4
  ],
  [
    "Enalapril 5mg Tablet",
    "Enalapril",
    3
  ],
  [
    "Bisoprolol 2.5mg Tablet",
    "Bisoprolol",
    6
  ],
  [
    "Bisoprolol 5mg Tablet",
    "Bisoprolol",
    10
  ],
  [
    "Bisoprolol + Amlodipine 5/5mg Tablet",
    "Bisoprolol + Amlodipine",
    12
  ],
  [
    "Metoprolol 50mg Tablet",
    "Metoprolol",
    4
  ],
  [
    "Metoprolol 100mg XR Tablet",
    "Metoprolol",
    8
  ],
  [
    "Atenolol 50mg Tablet",
    "Atenolol",
    1
  ],
  [
    "Atenolol 100mg Tablet",
    "Atenolol",
    1.8
  ],
  [
    "Nebivolol 5mg Tablet",
    "Nebivolol",
    10
  ],
  [
    "Carvedilol 6.25mg Tablet",
    "Carvedilol",
    6
  ],
  [
    "Carvedilol 12.5mg Tablet",
    "Carvedilol",
    10
  ],
  [
    "Propranolol 10mg Tablet",
    "Propranolol",
    1
  ],
  [
    "Propranolol 40mg Tablet",
    "Propranolol",
    2
  ],
  [
    "Nifedipine 20mg SR Tablet",
    "Nifedipine",
    3
  ],
  [
    "Diltiazem 30mg Tablet",
    "Diltiazem",
    3
  ],
  [
    "Cilnidipine 10mg Tablet",
    "Cilnidipine",
    8
  ],
  [
    "Prazosin 2mg XR Tablet",
    "Prazosin",
    6
  ],
  [
    "Methyldopa 250mg Tablet",
    "Methyldopa",
    3
  ],
  [
    "Atorvastatin 10mg Tablet",
    "Atorvastatin",
    10
  ],
  [
    "Atorvastatin 20mg Tablet",
    "Atorvastatin",
    18
  ],
  [
    "Atorvastatin 40mg Tablet",
    "Atorvastatin",
    28
  ],
  [
    "Rosuvastatin 5mg Tablet",
    "Rosuvastatin",
    12
  ],
  [
    "Rosuvastatin 10mg Tablet",
    "Rosuvastatin",
    20
  ],
  [
    "Rosuvastatin 20mg Tablet",
    "Rosuvastatin",
    32
  ],
  [
    "Fenofibrate 160mg Tablet",
    "Fenofibrate",
    10
  ],
  [
    "Clopidogrel 75mg Tablet",
    "Clopidogrel",
    10
  ],
  [
    "Clopidogrel + Aspirin 75/75mg Tablet",
    "Clopidogrel + Aspirin",
    12
  ],
  [
    "Aspirin 75mg Enteric Tablet",
    "Aspirin",
    0.8
  ],
  [
    "Prasugrel 10mg Tablet",
    "Prasugrel",
    20
  ],
  [
    "Ticagrelor 90mg Tablet",
    "Ticagrelor",
    45
  ],
  [
    "Rivaroxaban 10mg Tablet",
    "Rivaroxaban",
    25
  ],
  [
    "Rivaroxaban 20mg Tablet",
    "Rivaroxaban",
    45
  ],
  [
    "Apixaban 5mg Tablet",
    "Apixaban",
    35
  ],
  [
    "Nitroglycerin 2.6mg SR Tablet",
    "Nitroglycerin",
    6
  ],
  [
    "Trimetazidine 35mg MR Tablet",
    "Trimetazidine",
    10
  ],
  [
    "Furosemide 40mg Tablet",
    "Furosemide",
    1.2
  ],
  [
    "Furosemide + Spironolactone 20/50mg Tablet",
    "Furosemide + Spironolactone",
    5
  ],
  [
    "Metformin 500mg Tablet",
    "Metformin",
    4
  ],
  [
    "Metformin 850mg Tablet",
    "Metformin",
    6
  ],
  [
    "Metformin 500mg XR Tablet",
    "Metformin",
    5
  ],
  [
    "Metformin 1000mg XR Tablet",
    "Metformin",
    9
  ],
  [
    "Glimepiride 1mg Tablet",
    "Glimepiride",
    6
  ],
  [
    "Glimepiride 2mg Tablet",
    "Glimepiride",
    10
  ],
  [
    "Glimepiride 4mg Tablet",
    "Glimepiride",
    16
  ],
  [
    "Glimepiride + Metformin 2/500mg Tablet",
    "Glimepiride + Metformin",
    12
  ],
  [
    "Gliclazide 80mg Tablet",
    "Gliclazide",
    6
  ],
  [
    "Gliclazide 30mg MR Tablet",
    "Gliclazide",
    10
  ],
  [
    "Gliclazide 60mg MR Tablet",
    "Gliclazide",
    18
  ],
  [
    "Glibenclamide 5mg Tablet",
    "Glibenclamide",
    1
  ],
  [
    "Sitagliptin 50mg Tablet",
    "Sitagliptin",
    20
  ],
  [
    "Sitagliptin 100mg Tablet",
    "Sitagliptin",
    35
  ],
  [
    "Sitagliptin + Metformin 50/500mg Tablet",
    "Sitagliptin + Metformin",
    22
  ],
  [
    "Sitagliptin + Metformin 50/1000mg Tablet",
    "Sitagliptin + Metformin",
    26
  ],
  [
    "Vildagliptin 50mg Tablet",
    "Vildagliptin",
    16
  ],
  [
    "Vildagliptin + Metformin 50/500mg Tablet",
    "Vildagliptin + Metformin",
    18
  ],
  [
    "Vildagliptin + Metformin 50/850mg Tablet",
    "Vildagliptin + Metformin",
    22
  ],
  [
    "Linagliptin 5mg Tablet",
    "Linagliptin",
    18
  ],
  [
    "Linagliptin + Metformin 2.5/500mg Tablet",
    "Linagliptin + Metformin",
    20
  ],
  [
    "Linagliptin + Metformin 2.5/850mg Tablet",
    "Linagliptin + Metformin",
    24
  ],
  [
    "Empagliflozin 10mg Tablet",
    "Empagliflozin",
    25
  ],
  [
    "Empagliflozin 25mg Tablet",
    "Empagliflozin",
    40
  ],
  [
    "Empagliflozin + Linagliptin 10/5mg Tablet",
    "Empagliflozin + Linagliptin",
    35
  ],
  [
    "Dapagliflozin 5mg Tablet",
    "Dapagliflozin",
    16
  ],
  [
    "Dapagliflozin 10mg Tablet",
    "Dapagliflozin",
    25
  ],
  [
    "Pioglitazone 15mg Tablet",
    "Pioglitazone",
    5
  ],
  [
    "Pioglitazone 30mg Tablet",
    "Pioglitazone",
    9
  ],
  [
    "Voglibose 0.2mg Tablet",
    "Voglibose",
    6
  ],
  [
    "Levothyroxine 25mcg Tablet",
    "Levothyroxine",
    2
  ],
  [
    "Levothyroxine 50mcg Tablet",
    "Levothyroxine",
    2.5
  ],
  [
    "Levothyroxine 100mcg Tablet",
    "Levothyroxine",
    4
  ],
  [
    "Carbimazole 5mg Tablet",
    "Carbimazole",
    2.5
  ],
  [
    "Prednisolone 5mg Tablet",
    "Prednisolone",
    1.5
  ],
  [
    "Prednisolone 10mg Tablet",
    "Prednisolone",
    2.8
  ],
  [
    "Prednisolone 20mg Tablet",
    "Prednisolone",
    5
  ],
  [
    "Deflazacort 6mg Tablet",
    "Deflazacort",
    10
  ],
  [
    "Calcium Carbonate 500mg Tablet",
    "Calcium Carbonate",
    5
  ],
  [
    "Calcium + Vitamin D3 500mg/200IU Tablet",
    "Calcium + Vitamin D3",
    8
  ],
  [
    "Coral Calcium + Vitamin D3 500mg/200IU Tablet",
    "Coral Calcium + Vitamin D3",
    10
  ],
  [
    "Coral Calcium + Vitamin D3 DX 600mg/400IU Tablet",
    "Coral Calcium + Vitamin D3",
    13
  ],
  [
    "Calcium Orotate 400mg Tablet",
    "Calcium Orotate",
    12
  ],
  [
    "Calcium + Vitamin D3 + Minerals Tablet",
    "Calcium + Multimineral",
    10
  ],
  [
    "Vitamin B1 + B6 + B12 Tablet",
    "Vitamin B1 + B6 + B12",
    10
  ],
  [
    "Vitamin B1 + B6 + B12 3ml Injection",
    "Vitamin B1 + B6 + B12",
    28
  ],
  [
    "Vitamin B-Complex Tablet",
    "Vitamin B-Complex",
    2
  ],
  [
    "Vitamin B-Complex + Zinc Tablet",
    "Vitamin B-Complex + Zinc",
    4
  ],
  [
    "Vitamin B-Complex + Zinc Syrup 100ml",
    "Vitamin B-Complex + Zinc",
    65
  ],
  [
    "Vitamin B-Complex + Zinc Syrup 200ml",
    "Vitamin B-Complex + Zinc",
    110
  ],
  [
    "Multivitamin + Multimineral Gold Tablet",
    "Multivitamin + Multimineral",
    10
  ],
  [
    "Multivitamin + Multimineral Silver Tablet",
    "Multivitamin + Multimineral",
    10
  ],
  [
    "Multivitamin + Cod Liver Oil Syrup 100ml",
    "Multivitamin + Cod Liver Oil",
    110
  ],
  [
    "Paediatric Multivitamin Drops 15ml",
    "Multivitamin",
    40
  ],
  [
    "Vitamin C 250mg Chewable Tablet",
    "Ascorbic Acid",
    1.9
  ],
  [
    "Vitamin C 500mg Chewable Tablet",
    "Ascorbic Acid",
    3.5
  ],
  [
    "Vitamin C + Zinc Chewable Tablet",
    "Vitamin C + Zinc",
    5
  ],
  [
    "Vitamin E 200IU Softgel Capsule",
    "Tocopherol",
    4.5
  ],
  [
    "Vitamin E 400IU Softgel Capsule",
    "Tocopherol",
    7
  ],
  [
    "Vitamin D3 2000IU Capsule",
    "Cholecalciferol",
    5
  ],
  [
    "Vitamin D3 20000IU Capsule",
    "Cholecalciferol",
    25
  ],
  [
    "Vitamin D3 40000IU Capsule",
    "Cholecalciferol",
    45
  ],
  [
    "Vitamin D3 200000IU Injection",
    "Cholecalciferol",
    150
  ],
  [
    "Carbonyl Iron + Folic Acid + Zinc Capsule",
    "Iron + Folic Acid + Zinc",
    4
  ],
  [
    "Ferrous Sulfate + Folic Acid Tablet",
    "Ferrous Sulfate + Folic Acid",
    2
  ],
  [
    "Iron Polymaltose Complex Syrup 100ml",
    "Iron Polymaltose",
    95
  ],
  [
    "Iron Sucrose 100mg/5ml IV Injection",
    "Iron Sucrose",
    320
  ],
  [
    "Folic Acid 5mg Tablet",
    "Folic Acid",
    0.5
  ],
  [
    "Methylcobalamin 500mcg Tablet",
    "Methylcobalamin",
    6
  ],
  [
    "Omega-3 Fish Oil 1000mg Capsule",
    "Omega-3 Fatty Acid",
    14
  ],
  [
    "Coenzyme Q10 100mg Capsule",
    "Ubidecarenone",
    35
  ],
  [
    "L-Carnitine 500mg Tablet",
    "Levocarnitine",
    18
  ],
  [
    "Biotin 5mg Tablet",
    "Biotin",
    12
  ],
  [
    "Magnesium Oxide 400mg Tablet",
    "Magnesium",
    8
  ],
  [
    "Potassium Chloride 600mg SR Tablet",
    "Potassium Chloride",
    3
  ],
  [
    "Amino Acid + Vitamin Infusion 500ml",
    "Amino Acid + Vitamin",
    650
  ],
  [
    "Evening Primrose Oil 1000mg Capsule",
    "Evening Primrose Oil",
    16
  ],
  [
    "Ginkgo Biloba 60mg Capsule",
    "Ginkgo Biloba",
    10
  ],
  [
    "Lutein + Zeaxanthin + Vitamins Tablet",
    "Lutein + Multivitamin",
    18
  ],
  [
    "Silymarin 140mg Capsule",
    "Silymarin",
    10
  ],
  [
    "Clonazepam 0.5mg Tablet",
    "Clonazepam",
    6
  ],
  [
    "Clonazepam 1mg Tablet",
    "Clonazepam",
    8
  ],
  [
    "Clonazepam 2mg Tablet",
    "Clonazepam",
    10
  ],
  [
    "Alprazolam 0.25mg Tablet",
    "Alprazolam",
    3.5
  ],
  [
    "Alprazolam 0.5mg Tablet",
    "Alprazolam",
    5
  ],
  [
    "Bromazepam 3mg Tablet",
    "Bromazepam",
    5
  ],
  [
    "Diazepam 5mg Tablet",
    "Diazepam",
    1
  ],
  [
    "Lorazepam 1mg Tablet",
    "Lorazepam",
    4
  ],
  [
    "Midazolam 7.5mg Tablet",
    "Midazolam",
    10
  ],
  [
    "Zolpidem 10mg Tablet",
    "Zolpidem",
    10
  ],
  [
    "Flupentixol + Melitracen 0.5/10mg Tablet",
    "Flupentixol + Melitracen",
    5
  ],
  [
    "Amitriptyline 10mg Tablet",
    "Amitriptyline",
    2
  ],
  [
    "Amitriptyline 25mg Tablet",
    "Amitriptyline",
    3.5
  ],
  [
    "Nortriptyline 10mg Tablet",
    "Nortriptyline",
    3
  ],
  [
    "Escitalopram 5mg Tablet",
    "Escitalopram",
    7
  ],
  [
    "Escitalopram 10mg Tablet",
    "Escitalopram",
    12
  ],
  [
    "Sertraline 50mg Tablet",
    "Sertraline",
    10
  ],
  [
    "Fluoxetine 20mg Capsule",
    "Fluoxetine",
    6
  ],
  [
    "Paroxetine 12.5mg CR Tablet",
    "Paroxetine",
    12
  ],
  [
    "Mirtazapine 15mg Tablet",
    "Mirtazapine",
    12
  ],
  [
    "Venlafaxine 75mg XR Capsule",
    "Venlafaxine",
    14
  ],
  [
    "Duloxetine 20mg Capsule",
    "Duloxetine",
    10
  ],
  [
    "Duloxetine 30mg Capsule",
    "Duloxetine",
    14
  ],
  [
    "Olanzapine 5mg Tablet",
    "Olanzapine",
    7
  ],
  [
    "Olanzapine 10mg Tablet",
    "Olanzapine",
    12
  ],
  [
    "Risperidone 2mg Tablet",
    "Risperidone",
    5
  ],
  [
    "Quetiapine 25mg Tablet",
    "Quetiapine",
    6
  ],
  [
    "Quetiapine 100mg Tablet",
    "Quetiapine",
    14
  ],
  [
    "Haloperidol 5mg Tablet",
    "Haloperidol",
    2
  ],
  [
    "Pregabalin 50mg Capsule",
    "Pregabalin",
    12
  ],
  [
    "Pregabalin 75mg Capsule",
    "Pregabalin",
    16
  ],
  [
    "Pregabalin 150mg Capsule",
    "Pregabalin",
    26
  ],
  [
    "Gabapentin 300mg Capsule",
    "Gabapentin",
    15
  ],
  [
    "Carbamazepine 200mg Tablet",
    "Carbamazepine",
    4
  ],
  [
    "Sodium Valproate 200mg Tablet",
    "Sodium Valproate",
    5
  ],
  [
    "Sodium Valproate 500mg CR Tablet",
    "Sodium Valproate",
    10
  ],
  [
    "Levetiracetam 500mg Tablet",
    "Levetiracetam",
    22
  ],
  [
    "Phenytoin 100mg Capsule",
    "Phenytoin",
    3
  ],
  [
    "Cinnarizine 15mg Tablet",
    "Cinnarizine",
    2
  ],
  [
    "Cinnarizine 25mg Tablet",
    "Cinnarizine",
    3
  ],
  [
    "Betahistine 8mg Tablet",
    "Betahistine",
    7
  ],
  [
    "Betahistine 16mg Tablet",
    "Betahistine",
    12
  ],
  [
    "Flunarizine 5mg Tablet",
    "Flunarizine",
    3.5
  ],
  [
    "Flunarizine 10mg Tablet",
    "Flunarizine",
    6
  ],
  [
    "Fluconazole 50mg Capsule",
    "Fluconazole",
    10
  ],
  [
    "Fluconazole 150mg Capsule",
    "Fluconazole",
    22
  ],
  [
    "Fluconazole 200mg Capsule",
    "Fluconazole",
    30
  ],
  [
    "Fluconazole 50mg/5ml Suspension 35ml",
    "Fluconazole",
    85
  ],
  [
    "Itraconazole 100mg Capsule",
    "Itraconazole",
    20
  ],
  [
    "Itraconazole 200mg Capsule",
    "Itraconazole",
    36
  ],
  [
    "Voriconazole 200mg Tablet",
    "Voriconazole",
    95
  ],
  [
    "Terbinafine 250mg Tablet",
    "Terbinafine",
    25
  ],
  [
    "Terbinafine 1% Cream 10gm",
    "Terbinafine",
    65
  ],
  [
    "Ketoconazole 200mg Tablet",
    "Ketoconazole",
    10
  ],
  [
    "Ketoconazole 2% Shampoo 100ml",
    "Ketoconazole",
    190
  ],
  [
    "Griseofulvin 500mg Tablet",
    "Griseofulvin",
    8
  ],
  [
    "Acyclovir 200mg Tablet",
    "Acyclovir",
    10
  ],
  [
    "Acyclovir 400mg Tablet",
    "Acyclovir",
    18
  ],
  [
    "Acyclovir 5% Cream 5gm",
    "Acyclovir",
    55
  ],
  [
    "Valacyclovir 500mg Tablet",
    "Valacyclovir",
    35
  ],
  [
    "Clotrimazole 1% Cream 20gm",
    "Clotrimazole",
    45
  ],
  [
    "Miconazole + Hydrocortisone Cream 15gm",
    "Miconazole + Hydrocortisone",
    55
  ],
  [
    "Econazole + Triamcinolone Cream 15gm",
    "Econazole + Triamcinolone",
    55
  ],
  [
    "Luliconazole 1% Cream 10gm",
    "Luliconazole",
    120
  ],
  [
    "Sertaconazole 2% Cream 15gm",
    "Sertaconazole",
    110
  ],
  [
    "Clobetasol Propionate 0.05% Cream 15gm",
    "Clobetasol Propionate",
    45
  ],
  [
    "Clobetasol Propionate 0.05% Ointment 15gm",
    "Clobetasol Propionate",
    45
  ],
  [
    "Betamethasone + Neomycin Cream 15gm",
    "Betamethasone + Neomycin",
    40
  ],
  [
    "Mometasone Furoate 0.1% Cream 15gm",
    "Mometasone Furoate",
    75
  ],
  [
    "Hydrocortisone 1% Cream 15gm",
    "Hydrocortisone",
    40
  ],
  [
    "Fusidic Acid 2% Cream 10gm",
    "Fusidic Acid",
    85
  ],
  [
    "Mupirocin 2% Ointment 10gm",
    "Mupirocin",
    130
  ],
  [
    "Silver Sulfadiazine 1% Cream 25gm",
    "Silver Sulfadiazine",
    50
  ],
  [
    "Povidone-Iodine 5% Ointment 15gm",
    "Povidone-Iodine",
    40
  ],
  [
    "Povidone-Iodine 10% Solution 100ml",
    "Povidone-Iodine",
    75
  ],
  [
    "Permethrin 5% Cream 30gm",
    "Permethrin",
    55
  ],
  [
    "Permethrin 5% Lotion 60ml",
    "Permethrin",
    80
  ],
  [
    "Ivermectin 6mg Tablet",
    "Ivermectin",
    5
  ],
  [
    "Ivermectin 12mg Tablet",
    "Ivermectin",
    10
  ],
  [
    "Calamine Lotion 100ml",
    "Calamine + Zinc Oxide",
    65
  ],
  [
    "Adapalene 0.1% Gel 15gm",
    "Adapalene",
    110
  ],
  [
    "Clindamycin 1% Gel 15gm",
    "Clindamycin",
    90
  ],
  [
    "Benzoyl Peroxide 2.5% Gel 20gm",
    "Benzoyl Peroxide",
    85
  ],
  [
    "Isotretinoin 10mg Capsule",
    "Isotretinoin",
    15
  ],
  [
    "Isotretinoin 20mg Capsule",
    "Isotretinoin",
    25
  ],
  [
    "Minoxidil 5% Topical Solution 60ml",
    "Minoxidil",
    450
  ],
  [
    "Finasteride 1mg Tablet",
    "Finasteride",
    12
  ],
  [
    "Tacrolimus 0.1% Ointment 10gm",
    "Tacrolimus",
    250
  ],
  [
    "Moxifloxacin 0.5% Eye Drops 5ml",
    "Moxifloxacin",
    100
  ],
  [
    "Moxifloxacin + Dexamethasone Eye Drops 5ml",
    "Moxifloxacin + Dexamethasone",
    120
  ],
  [
    "Ciprofloxacin 0.3% Eye/Ear Drops 5ml",
    "Ciprofloxacin",
    40
  ],
  [
    "Ciprofloxacin + Dexamethasone Eye/Ear Drops 5ml",
    "Ciprofloxacin + Dexamethasone",
    55
  ],
  [
    "Gatifloxacin 0.3% Eye Drops 5ml",
    "Gatifloxacin",
    90
  ],
  [
    "Levofloxacin 0.5% Eye Drops 5ml",
    "Levofloxacin",
    85
  ],
  [
    "Tobramycin 0.3% Eye Drops 5ml",
    "Tobramycin",
    75
  ],
  [
    "Tobramycin + Dexamethasone Eye Drops 5ml",
    "Tobramycin + Dexamethasone",
    110
  ],
  [
    "Chloramphenicol 0.5% Eye Drops 10ml",
    "Chloramphenicol",
    30
  ],
  [
    "Chloramphenicol 1% Eye Ointment 5gm",
    "Chloramphenicol",
    28
  ],
  [
    "Olopatadine 0.1% Eye Drops 5ml",
    "Olopatadine",
    120
  ],
  [
    "Olopatadine 0.2% Eye Drops 5ml",
    "Olopatadine",
    160
  ],
  [
    "Ketotifen 0.025% Eye Drops 5ml",
    "Ketotifen",
    85
  ],
  [
    "Sodium Cromoglycate 2% Eye Drops 10ml",
    "Sodium Cromoglycate",
    45
  ],
  [
    "Carboxymethylcellulose 0.5% Eye Drops 10ml",
    "Carboxymethylcellulose",
    130
  ],
  [
    "Polyethylene Glycol + Propylene Glycol Eye Drops 10ml",
    "PEG + Propylene Glycol",
    150
  ],
  [
    "Sodium Hyaluronate 0.1% Eye Drops 10ml",
    "Sodium Hyaluronate",
    190
  ],
  [
    "Timolol 0.5% Eye Drops 5ml",
    "Timolol",
    60
  ],
  [
    "Brimonidine + Timolol Eye Drops 5ml",
    "Brimonidine + Timolol",
    220
  ],
  [
    "Nepafenac 0.1% Eye Drops 5ml",
    "Nepafenac",
    180
  ],
  [
    "Fluorometholone 0.1% Eye Drops 5ml",
    "Fluorometholone",
    95
  ],
  [
    "Loteprednol 0.5% Eye Drops 5ml",
    "Loteprednol",
    160
  ],
  [
    "Xylometazoline 0.1% Adult Nasal Drops 15ml",
    "Xylometazoline",
    22
  ],
  [
    "Xylometazoline 0.05% Paediatric Nasal Drops 15ml",
    "Xylometazoline",
    20
  ],
  [
    "Oxymetazoline 0.05% Nasal Drops 15ml",
    "Oxymetazoline",
    25
  ],
  [
    "Sodium Chloride 0.9% Nasal Drops 15ml",
    "Sodium Chloride",
    20
  ],
  [
    "Fluticasone Propionate Nasal Spray 120 Sprays",
    "Fluticasone Propionate",
    260
  ],
  [
    "Mometasone Furoate Nasal Spray 120 Sprays",
    "Mometasone Furoate",
    280
  ],
  [
    "Clotrimazole 1% Ear Drops 15ml",
    "Clotrimazole",
    45
  ],
  [
    "Chlorhexidine 0.2% Mouthwash 100ml",
    "Chlorhexidine",
    75
  ],
  [
    "Tamsulosin 0.4mg MR Capsule",
    "Tamsulosin",
    14
  ],
  [
    "Tamsulosin + Dutasteride 0.4/0.5mg Capsule",
    "Tamsulosin + Dutasteride",
    24
  ],
  [
    "Alfuzosin 10mg ER Tablet",
    "Alfuzosin",
    15
  ],
  [
    "Silodosin 8mg Capsule",
    "Silodosin",
    20
  ],
  [
    "Finasteride 5mg Tablet",
    "Finasteride",
    12
  ],
  [
    "Solifenacin 5mg Tablet",
    "Solifenacin",
    18
  ],
  [
    "Mirabegron 25mg ER Tablet",
    "Mirabegron",
    25
  ],
  [
    "Sildenafil 50mg Tablet",
    "Sildenafil",
    35
  ],
  [
    "Sildenafil 100mg Tablet",
    "Sildenafil",
    50
  ],
  [
    "Tadalafil 10mg Tablet",
    "Tadalafil",
    40
  ],
  [
    "Tadalafil 20mg Tablet",
    "Tadalafil",
    65
  ],
  [
    "Dapoxetine 30mg Tablet",
    "Dapoxetine",
    30
  ],
  [
    "Potassium Citrate + Citric Acid Solution 200ml",
    "Potassium Citrate",
    140
  ],
  [
    "Norethisterone 5mg Tablet",
    "Norethisterone",
    7
  ],
  [
    "Allylestrenol 5mg Tablet",
    "Allylestrenol",
    10
  ],
  [
    "Dydrogesterone 10mg Tablet",
    "Dydrogesterone",
    45
  ],
  [
    "Progesterone 200mg Softgel Capsule",
    "Micronized Progesterone",
    35
  ],
  [
    "Tranexamic Acid 500mg Capsule",
    "Tranexamic Acid",
    22
  ],
  [
    "Tranexamic Acid 500mg/5ml Injection",
    "Tranexamic Acid",
    55
  ],
  [
    "Mifepristone + Misoprostol Combipack",
    "Mifepristone + Misoprostol",
    280
  ],
  [
    "Misoprostol 200mcg Tablet",
    "Misoprostol",
    15
  ],
  [
    "Clomiphene Citrate 50mg Tablet",
    "Clomiphene Citrate",
    10
  ],
  [
    "Letrozole 2.5mg Tablet",
    "Letrozole",
    25
  ],
  [
    "Levonorgestrel 1.5mg Emergency Tablet",
    "Levonorgestrel",
    65
  ],
  [
    "Levonorgestrel + Ethinylestradiol Oral Pill",
    "Levonorgestrel + Ethinylestradiol",
    40
  ],
  [
    "Desogestrel + Ethinylestradiol Oral Pill",
    "Desogestrel + Ethinylestradiol",
    120
  ],
  [
    "Clotrimazole 100mg Vaginal Tablet",
    "Clotrimazole",
    15
  ],
  [
    "Clotrimazole 500mg Vaginal Tablet",
    "Clotrimazole",
    40
  ],
  [
    "Metronidazole + Miconazole Vaginal Suppository",
    "Metronidazole + Miconazole",
    25
  ],
  [
    "Cabergoline 0.5mg Tablet",
    "Cabergoline",
    70
  ],
  [
    "Bromocriptine 2.5mg Tablet",
    "Bromocriptine",
    12
  ],
  [
    "Oxytocin 5IU/ml Injection",
    "Oxytocin",
    25
  ],
  [
    "Normal Saline (0.9% NaCl) 500ml IV",
    "Sodium Chloride",
    85
  ],
  [
    "Normal Saline (0.9% NaCl) 1000ml IV",
    "Sodium Chloride",
    120
  ],
  [
    "5% Dextrose in Aqua (5% DA) 500ml IV",
    "Dextrose",
    90
  ],
  [
    "5% Dextrose in Aqua (5% DA) 1000ml IV",
    "Dextrose",
    125
  ],
  [
    "5% Dextrose in Normal Saline (5% DNS) 500ml IV",
    "Dextrose + Sodium Chloride",
    95
  ],
  [
    "5% Dextrose in Normal Saline (5% DNS) 1000ml IV",
    "Dextrose + Sodium Chloride",
    135
  ],
  [
    "Hartmann Solution (Ringer Lactate) 500ml IV",
    "Ringer Lactate",
    95
  ],
  [
    "Hartmann Solution (Ringer Lactate) 1000ml IV",
    "Ringer Lactate",
    135
  ],
  [
    "10% Dextrose Aqua 500ml IV",
    "Dextrose",
    100
  ],
  [
    "20% Mannitol 500ml IV Infusion",
    "Mannitol",
    260
  ],
  [
    "Cholera Saline 500ml IV",
    "Cholera Saline",
    90
  ],
  [
    "Cholera Saline 1000ml IV",
    "Cholera Saline",
    130
  ],
  [
    "Hydrocortisone 100mg IV Injection",
    "Hydrocortisone",
    60
  ],
  [
    "Dexamethasone 5mg/ml Injection",
    "Dexamethasone",
    20
  ],
  [
    "Dexamethasone 0.5mg Tablet",
    "Dexamethasone",
    1
  ],
  [
    "Methylprednisolone 500mg IV Injection",
    "Methylprednisolone",
    750
  ],
  [
    "Ceftriaxone + Sulbactam 1.5gm IV Injection",
    "Ceftriaxone + Sulbactam",
    280
  ],
  [
    "Piperacillin + Tazobactam 4.5gm IV Injection",
    "Piperacillin + Tazobactam",
    650
  ],
  [
    "Amikacin 500mg/2ml Injection",
    "Amikacin",
    85
  ],
  [
    "Gentamicin 80mg/2ml Injection",
    "Gentamicin",
    25
  ],
  [
    "Vancomycin 500mg IV Injection",
    "Vancomycin",
    450
  ],
  [
    "Enoxaparin 40mg/0.4ml Prefilled Syringe",
    "Enoxaparin",
    420
  ],
  [
    "Enoxaparin 60mg/0.6ml Prefilled Syringe",
    "Enoxaparin",
    580
  ],
  [
    "Vitamin K1 (Phytomenadione) 10mg Injection",
    "Phytomenadione",
    45
  ],
  [
    "Water for Injection 5ml Ampoule",
    "Water for Injection",
    8
  ],
  [
    "Lidocaine 2% Injection 50ml Vial",
    "Lidocaine",
    65
  ],
  [
    "Paracetamol + Domperidone 500/10mg Tablet",
    "Paracetamol + Domperidone",
    4
  ],
  [
    "Caffeine + Ergotamine 100/1mg Tablet",
    "Caffeine + Ergotamine",
    6
  ],
  [
    "Sumatriptan 50mg Tablet",
    "Sumatriptan",
    35
  ],
  [
    "Zolmitriptan 2.5mg Tablet",
    "Zolmitriptan",
    40
  ],
  [
    "Tolfenamic Acid 200mg Tablet",
    "Tolfenamic Acid",
    12
  ],
  [
    "Rabeprazole + Domperidone 20/30mg Capsule",
    "Rabeprazole + Domperidone",
    10
  ],
  [
    "Pantoprazole + Domperidone 40/30mg Capsule",
    "Pantoprazole + Domperidone",
    11
  ],
  [
    "Omeprazole + Sodium Bicarbonate 20/1100mg Capsule",
    "Omeprazole + Sodium Bicarbonate",
    8
  ],
  [
    "Sucralfate 1gm/5ml Suspension 200ml",
    "Sucralfate",
    160
  ],
  [
    "Ursodeoxycholic Acid 300mg Tablet",
    "Ursodeoxycholic Acid",
    22
  ],
  [
    "Rifaximin 200mg Tablet",
    "Rifaximin",
    20
  ],
  [
    "Rifaximin 550mg Tablet",
    "Rifaximin",
    45
  ],
  [
    "Mesalazine 400mg Tablet",
    "Mesalazine",
    12
  ],
  [
    "Sulfasalazine 500mg Tablet",
    "Sulfasalazine",
    8
  ],
  [
    "L-Ornithine L-Aspartate 3gm Sachet",
    "L-Ornithine L-Aspartate",
    45
  ],
  [
    "Pancreatin 10000IU Capsule",
    "Pancreatin",
    18
  ],
  [
    "Dicyclomine 10mg Tablet",
    "Dicyclomine",
    2
  ],
  [
    "Mebendazole 100mg/5ml Suspension 30ml",
    "Mebendazole",
    25
  ],
  [
    "Pyrantel Pamoate 250mg Tablet",
    "Pyrantel Pamoate",
    3
  ],
  [
    "Co-Trimoxazole 960mg DS Tablet",
    "Sulfamethoxazole + Trimethoprim",
    2.5
  ],
  [
    "Co-Trimoxazole 240mg/5ml Suspension 60ml",
    "Sulfamethoxazole + Trimethoprim",
    40
  ],
  [
    "Clindamycin 300mg Capsule",
    "Clindamycin",
    18
  ],
  [
    "Aztreonam 1gm IV Injection",
    "Aztreonam",
    480
  ],
  [
    "Rupatadine + Montelukast 10/10mg Tablet",
    "Rupatadine + Montelukast",
    18
  ],
  [
    "Fexofenadine + Montelukast 120/10mg Tablet",
    "Fexofenadine + Montelukast",
    18
  ],
  [
    "Acebrophylline 100mg Capsule",
    "Acebrophylline",
    12
  ],
  [
    "Acetylcysteine 600mg Effervescent Tablet",
    "Acetylcysteine",
    22
  ],
  [
    "N-Acetylcysteine 200mg Sachet",
    "Acetylcysteine",
    12
  ],
  [
    "Sacubitril + Valsartan 50mg Tablet",
    "Sacubitril + Valsartan",
    35
  ],
  [
    "Sacubitril + Valsartan 100mg Tablet",
    "Sacubitril + Valsartan",
    55
  ],
  [
    "Ivabradine 5mg Tablet",
    "Ivabradine",
    15
  ],
  [
    "Ranolazine 500mg ER Tablet",
    "Ranolazine",
    22
  ],
  [
    "Digoxin 0.25mg Tablet",
    "Digoxin",
    2
  ],
  [
    "Spironolactone 25mg Tablet",
    "Spironolactone",
    4
  ],
  [
    "Torsemide 10mg Tablet",
    "Torsemide",
    6
  ],
  [
    "Indapamide 1.5mg SR Tablet",
    "Indapamide",
    6
  ],
  [
    "Ezetimibe 10mg Tablet",
    "Ezetimibe",
    18
  ],
  [
    "Rosuvastatin + Ezetimibe 10/10mg Tablet",
    "Rosuvastatin + Ezetimibe",
    28
  ],
  [
    "Cilostazol 100mg Tablet",
    "Cilostazol",
    12
  ],
  [
    "Piracetam 800mg Tablet",
    "Piracetam",
    10
  ],
  [
    "Citicoline 500mg Tablet",
    "Citicoline",
    35
  ],
  [
    "Donepezil 5mg Tablet",
    "Donepezil",
    16
  ],
  [
    "Memantine 10mg Tablet",
    "Memantine",
    20
  ],
  [
    "Allopurinol 100mg Tablet",
    "Allopurinol",
    2
  ],
  [
    "Chlorhexidine + Cetrimide Antiseptic Liquid 100ml",
    "Chlorhexidine + Cetrimide",
    75
  ],
  [
    "Hexetidine 0.1% Mouthwash 120ml",
    "Hexetidine",
    95
  ],
  [
    "Benzydamine 0.15% Oral Rinse 120ml",
    "Benzydamine",
    110
  ],
  [
    "Miconazole 2% Oral Gel 15gm",
    "Miconazole",
    55
  ],
  [
    "Nystatin 100000IU/ml Oral Drops 30ml",
    "Nystatin",
    60
  ],
  [
    "Oseltamivir 75mg Capsule",
    "Oseltamivir",
    60
  ],
  [
    "Entecavir 0.5mg Tablet",
    "Entecavir",
    45
  ],
  [
    "Tenofovir Disoproxil 300mg Tablet",
    "Tenofovir",
    55
  ],
  [
    "Hydroxychloroquine 200mg Tablet",
    "Hydroxychloroquine",
    10
  ],
  [
    "Methotrexate 2.5mg Tablet",
    "Methotrexate",
    6
  ],
  [
    "Colchicine 0.6mg Tablet",
    "Colchicine",
    4
  ],
  [
    "Allopurinol 300mg Tablet",
    "Allopurinol",
    5
  ],
  [
    "Flavoxate 200mg Tablet",
    "Flavoxate",
    12
  ],
  [
    "Nitrofurantoin 100mg Tablet",
    "Nitrofurantoin",
    6
  ],
  [
    "Fosfomycin 3gm Sachet",
    "Fosfomycin",
    350
  ],
  [
    "Docusate Sodium 100mg Capsule",
    "Docusate Sodium",
    4
  ],
  [
    "Ispaghula Husk 3.5gm Sachet",
    "Ispaghula Husk",
    12
  ],
  [
    "Polyethylene Glycol 3350 Powder 17gm Sachet",
    "Macrogol",
    35
  ],
  [
    "Oral Rehydration Salt (ORS) Flavoured Sachet",
    "Oral Rehydration Salts",
    7
  ],
  [
    "Saccharomyces Boulardii 250mg Capsule",
    "Saccharomyces Boulardii",
    25
  ],
  [
    "Bacillus Clausii 2 Billion/5ml Oral Suspension",
    "Bacillus Clausii",
    55
  ],
  [
    "Simethicone + Aluminium + Magnesium Tablet",
    "Simethicone + Antacid",
    2.5
  ],
  [
    "Paracetamol + Ibuprofen 325/400mg Tablet",
    "Paracetamol + Ibuprofen",
    4
  ],
  [
    "Flurbiprofen 100mg Tablet",
    "Flurbiprofen",
    6
  ],
  [
    "Lornoxicam 8mg Tablet",
    "Lornoxicam",
    10
  ],
  [
    "Etodolac 400mg ER Tablet",
    "Etodolac",
    14
  ],
  [
    "Chlorzoxazone + Paracetamol 250/300mg Tablet",
    "Chlorzoxazone + Paracetamol",
    6
  ],
  [
    "Methocarbamol 500mg Tablet",
    "Methocarbamol",
    7
  ],
  [
    "Pseudoephedrine + Triprolidine Tablet",
    "Pseudoephedrine + Triprolidine",
    3
  ],
  [
    "Phenylephrine + Chlorpheniramine + Paracetamol Tablet",
    "Paracetamol + Phenylephrine + CPM",
    3
  ],
  [
    "Salbutamol + Guaifenesin Syrup 100ml",
    "Salbutamol + Guaifenesin",
    45
  ],
  [
    "Terbutaline + Bromhexine + Guaifenesin Syrup 100ml",
    "Terbutaline + Bromhexine",
    65
  ],
  [
    "Deflazacort 24mg Tablet",
    "Deflazacort",
    32
  ],
  [
    "Budesonide 200mcg Inhaler",
    "Budesonide",
    280
  ],
  [
    "Beclomethasone 250mcg Inhaler",
    "Beclomethasone",
    250
  ],
  [
    "Fluticasone + Azelastine Nasal Spray",
    "Fluticasone + Azelastine",
    360
  ],
  [
    "Alfacalcidol 0.25mcg Capsule",
    "Alfacalcidol",
    8
  ],
  [
    "Calcitriol 0.25mcg Capsule",
    "Calcitriol",
    10
  ],
  [
    "Mecobalamin + Alpha Lipoic Acid Capsule",
    "Mecobalamin + ALA",
    14
  ],
  [
    "Zinc + Vitamin B-Complex + Vitamin C Tablet",
    "Vitamin B + C + Zinc",
    5
  ],
  [
    "Multivitamin + Lysine Syrup 200ml",
    "Multivitamin + Lysine",
    145
  ],
  [
    "Ferrous Fumarate + Folic Acid Capsule",
    "Ferrous Fumarate + Folic Acid",
    3
  ],
  [
    "Pramipexole 0.25mg Tablet",
    "Pramipexole",
    10
  ],
  [
    "Trihexyphenidyl 2mg Tablet",
    "Trihexyphenidyl",
    1.5
  ],
  [
    "Prochlorperazine 5mg Tablet",
    "Prochlorperazine",
    1.5
  ],
  [
    "Meclizine + Pyridoxine 25/50mg Tablet",
    "Meclizine + Pyridoxine",
    3
  ],
  [
    "Sumatriptan + Naproxen 85/500mg Tablet",
    "Sumatriptan + Naproxen",
    40
  ],
  [
    "Topiramate 25mg Tablet",
    "Topiramate",
    8
  ],
  [
    "Lamotrigine 25mg Tablet",
    "Lamotrigine",
    9
  ],
  [
    "Clobazam 10mg Tablet",
    "Clobazam",
    7
  ],
  [
    "Dapagliflozin + Metformin 5/1000mg ER Tablet",
    "Dapagliflozin + Metformin",
    26
  ],
  [
    "Empagliflozin + Metformin 12.5/500mg Tablet",
    "Empagliflozin + Metformin",
    30
  ],
  [
    "Gliclazide + Metformin 80/500mg Tablet",
    "Gliclazide + Metformin",
    9
  ],
  [
    "Glipizide 5mg Tablet",
    "Glipizide",
    2
  ],
  [
    "Acarbose 50mg Tablet",
    "Acarbose",
    8
  ],
  [
    "Teneligliptin 20mg Tablet",
    "Teneligliptin",
    14
  ],
  [
    "Teneligliptin + Metformin 20/500mg Tablet",
    "Teneligliptin + Metformin",
    16
  ],
  [
    "Amlodipine + Indapamide 5/1.5mg Tablet",
    "Amlodipine + Indapamide",
    10
  ],
  [
    "Olmesartan + Amlodipine + HCTZ 20/5/12.5mg Tablet",
    "Olmesartan + Amlodipine + HCTZ",
    16
  ],
  [
    "Telmisartan + Amlodipine + HCTZ 40/5/12.5mg Tablet",
    "Telmisartan + Amlodipine + HCTZ",
    16
  ],
  [
    "Valsartan + HCTZ 80/12.5mg Tablet",
    "Valsartan + HCTZ",
    14
  ],
  [
    "Rosuvastatin + Fenofibrate 10/160mg Tablet",
    "Rosuvastatin + Fenofibrate",
    24
  ],
  [
    "Atorvastatin + Ezetimibe 10/10mg Tablet",
    "Atorvastatin + Ezetimibe",
    22
  ],
  [
    "Bisoprolol + HCTZ 2.5/6.25mg Tablet",
    "Bisoprolol + HCTZ",
    8
  ],
  [
    "Torsemide + Spironolactone 10/50mg Tablet",
    "Torsemide + Spironolactone",
    10
  ],
  [
    "Ketoconazole + Zinc Pyrithione Shampoo 100ml",
    "Ketoconazole + ZPTO",
    220
  ],
  [
    "Clobetasol + Salicylic Acid Ointment 15gm",
    "Clobetasol + Salicylic Acid",
    65
  ],
  [
    "Betamethasone + Calcipotriol Ointment 15gm",
    "Betamethasone + Calcipotriol",
    240
  ],
  [
    "Mometasone + Fusidic Acid Cream 10gm",
    "Mometasone + Fusidic Acid",
    110
  ],
  [
    "Urea 10% + Lactic Acid Cream 50gm",
    "Urea + Lactic Acid",
    120
  ],
  [
    "Benzyl Benzoate 25% Application 100ml",
    "Benzyl Benzoate",
    45
  ],
  [
    "Ofloxacin + Ornidazole 200/500mg Tablet",
    "Ofloxacin + Ornidazole",
    14
  ],
  [
    "Ciprofloxacin + Tinidazole 500/600mg Tablet",
    "Ciprofloxacin + Tinidazole",
    16
  ],
  [
    "Cefixime + Clavulanic Acid 200/125mg Tablet",
    "Cefixime + Clavulanic Acid",
    45
  ],
  [
    "Azithromycin 1gm Tablet",
    "Azithromycin",
    65
  ],
  [
    "Doxycycline + Lactobacillus 100mg Capsule",
    "Doxycycline + Probiotic",
    6
  ],
  [
    "Pefloxacin 400mg Tablet",
    "Pefloxacin",
    10
  ],
  [
    "Sparfloxacin 200mg Tablet",
    "Sparfloxacin",
    15
  ],
  [
    "Prulifloxacin 600mg Tablet",
    "Prulifloxacin",
    35
  ],
  [
    "Faropenem 200mg Tablet",
    "Faropenem",
    55
  ],
  [
    "Cefadroxil 500mg Capsule",
    "Cefadroxil",
    16
  ],
  [
    "Cefadroxil 250mg/5ml Suspension 60ml",
    "Cefadroxil",
    110
  ],
  [
    "Ceftibuten 400mg Capsule",
    "Ceftibuten",
    110
  ],
  [
    "Cefditoren 200mg Tablet",
    "Cefditoren",
    48
  ],
  [
    "Doripenem 500mg IV Injection",
    "Doripenem",
    950
  ],
  [
    "Imipenem + Cilastatin 500mg IV Injection",
    "Imipenem + Cilastatin",
    900
  ],
  [
    "Levofloxacin 500mg/100ml IV Infusion",
    "Levofloxacin",
    140
  ],
  [
    "Ciprofloxacin 200mg/100ml IV Infusion",
    "Ciprofloxacin",
    110
  ],
  [
    "Moxifloxacin 400mg/250ml IV Infusion",
    "Moxifloxacin",
    350
  ],
  [
    "Fluconazole 200mg/100ml IV Infusion",
    "Fluconazole",
    220
  ],
  [
    "Erythromycin 250mg Tablet",
    "Erythromycin",
    4.5
  ],
  [
    "Clarithromycin 125mg/5ml Suspension 70ml",
    "Clarithromycin",
    240
  ],
  [
    "Azithromycin 100mg/5ml Suspension 15ml",
    "Azithromycin",
    65
  ],
  [
    "Cefixime 100mg Capsule",
    "Cefixime",
    20
  ],
  [
    "Cefuroxime 125mg Tablet",
    "Cefuroxime",
    14
  ],
  [
    "Cefuroxime 750mg IV Injection",
    "Cefuroxime",
    140
  ],
  [
    "Cefotaxime 500mg IV Injection",
    "Cefotaxime",
    65
  ],
  [
    "Amoxicillin + Flucloxacillin 250/250mg Capsule",
    "Amoxicillin + Flucloxacillin",
    12
  ],
  [
    "Cephalexin 250mg Capsule",
    "Cephalexin",
    8
  ],
  [
    "Cephradine 125mg/1.25ml Paediatric Drops 15ml",
    "Cephradine",
    65
  ],
  [
    "Paracetamol 500mg + Metoclopramide 5mg Tablet",
    "Paracetamol + Metoclopramide",
    3
  ],
  [
    "Paracetamol + Tramadol + Caffeine Tablet",
    "Paracetamol + Tramadol",
    9
  ],
  [
    "Diclofenac Potassium 50mg Tablet",
    "Diclofenac Potassium",
    2
  ],
  [
    "Etodolac 200mg Capsule",
    "Etodolac",
    8
  ],
  [
    "Celecoxib 100mg Capsule",
    "Celecoxib",
    6
  ],
  [
    "Celecoxib 200mg Capsule",
    "Celecoxib",
    10
  ],
  [
    "Nimesulide 100mg Tablet",
    "Nimesulide",
    3
  ],
  [
    "Ketoprofen 100mg SR Capsule",
    "Ketoprofen",
    8
  ],
  [
    "Ketoprofen 2.5% Gel 30gm",
    "Ketoprofen",
    85
  ],
  [
    "Piroxicam 0.5% Gel 25gm",
    "Piroxicam",
    65
  ],
  [
    "Methyl Salicylate + Menthol Pain Relief Gel 30gm",
    "Methyl Salicylate + Menthol",
    75
  ],
  [
    "Omeprazole + Domperidone 20/10mg Capsule",
    "Omeprazole + Domperidone",
    8
  ],
  [
    "Esomeprazole + Domperidone 20/30mg Capsule",
    "Esomeprazole + Domperidone",
    11
  ],
  [
    "Pantoprazole + Itopride 40/150mg Capsule",
    "Pantoprazole + Itopride",
    14
  ],
  [
    "Misoprostol + Diclofenac 50/200mcg Tablet",
    "Diclofenac + Misoprostol",
    12
  ],
  [
    "Lactulose + Ispaghula Oral Suspension 200ml",
    "Lactulose + Ispaghula",
    260
  ],
  [
    "Sodium Picosulfate 5mg Tablet",
    "Sodium Picosulfate",
    3
  ],
  [
    "Hyoscine Butylbromide 20mg/ml Injection",
    "Hyoscine Butylbromide",
    22
  ],
  [
    "Phloroglucinol 80mg Tablet",
    "Phloroglucinol",
    8
  ],
  [
    "Chlordiazepoxide + Clidinium 5/2.5mg Tablet",
    "Chlordiazepoxide + Clidinium",
    2.5
  ],
  [
    "Alverine Citrate 60mg Capsule",
    "Alverine Citrate",
    6
  ],
  [
    "Peppermint Oil 187mg Enteric Capsule",
    "Peppermint Oil",
    10
  ],
  [
    "Pinaverium Bromide 50mg Tablet",
    "Pinaverium Bromide",
    12
  ],
  [
    "Dimenhydrinate 50mg Tablet",
    "Dimenhydrinate",
    2
  ],
  [
    "Promethazine 25mg Tablet",
    "Promethazine",
    2
  ],
  [
    "Promethazine 5mg/5ml Syrup 100ml",
    "Promethazine",
    40
  ],
  [
    "Cyproheptadine 4mg Tablet",
    "Cyproheptadine",
    1.5
  ],
  [
    "Loratadine + Pseudoephedrine 5/120mg Tablet",
    "Loratadine + Pseudoephedrine",
    5
  ],
  [
    "Desloratadine + Montelukast 5/10mg Tablet",
    "Desloratadine + Montelukast",
    15
  ],
  [
    "Fexofenadine + Pseudoephedrine 60/120mg Tablet",
    "Fexofenadine + Pseudoephedrine",
    10
  ],
  [
    "Ambroxol + Salbutamol Syrup 100ml",
    "Ambroxol + Salbutamol",
    60
  ],
  [
    "Levosalbutamol + Ambroxol Syrup 100ml",
    "Levosalbutamol + Ambroxol",
    70
  ],
  [
    "Salbutamol 100mcg Rotacap",
    "Salbutamol",
    3
  ],
  [
    "Budesonide 200mcg Rotacap",
    "Budesonide",
    6
  ],
  [
    "Formoterol + Budesonide 6/200mcg Rotacap",
    "Formoterol + Budesonide",
    10
  ],
  [
    "Formoterol + Budesonide 6/400mcg Rotacap",
    "Formoterol + Budesonide",
    14
  ],
  [
    "Montelukast 10mg + Levocetirizine 5mg Tablet",
    "Montelukast + Levocetirizine",
    16
  ],
  [
    "Roflumilast 500mcg Tablet",
    "Roflumilast",
    22
  ],
  [
    "Carbocisteine 375mg Capsule",
    "Carbocisteine",
    5
  ],
  [
    "Carbocisteine 250mg/5ml Syrup 100ml",
    "Carbocisteine",
    70
  ],
  [
    "Erdosteine 300mg Capsule",
    "Erdosteine",
    15
  ],
  [
    "Ivy Leaf Extract Cough Syrup 100ml",
    "Ivy Leaf Extract",
    140
  ],
  [
    "Captopril 25mg Tablet",
    "Captopril",
    2
  ],
  [
    "Perindopril 4mg Tablet",
    "Perindopril",
    12
  ],
  [
    "Perindopril + Amlodipine 5/5mg Tablet",
    "Perindopril + Amlodipine",
    18
  ],
  [
    "Telmisartan + Chlorthalidone 40/12.5mg Tablet",
    "Telmisartan + Chlorthalidone",
    14
  ],
  [
    "Olmesartan + Chlorthalidone 20/12.5mg Tablet",
    "Olmesartan + Chlorthalidone",
    14
  ],
  [
    "Chlorthalidone 12.5mg Tablet",
    "Chlorthalidone",
    3.5
  ],
  [
    "Metolazone 2.5mg Tablet",
    "Metolazone",
    8
  ],
  [
    "Amiodarone 200mg Tablet",
    "Amiodarone",
    12
  ],
  [
    "Sotalol 80mg Tablet",
    "Sotalol",
    6
  ],
  [
    "Warfarin 5mg Tablet",
    "Warfarin",
    3.5
  ],
  [
    "Dabigatran 110mg Capsule",
    "Dabigatran",
    45
  ],
  [
    "Nicorandil 5mg Tablet",
    "Nicorandil",
    10
  ],
  [
    "Isosorbide Mononitrate 20mg Tablet",
    "Isosorbide Mononitrate",
    3
  ],
  [
    "Isosorbide Dinitrate 10mg Tablet",
    "Isosorbide Dinitrate",
    2
  ],
  [
    "Pentoxifylline 400mg SR Tablet",
    "Pentoxifylline",
    7
  ],
  [
    "Simvastatin 10mg Tablet",
    "Simvastatin",
    6
  ],
  [
    "Simvastatin 20mg Tablet",
    "Simvastatin",
    10
  ],
  [
    "Pitavastatin 2mg Tablet",
    "Pitavastatin",
    14
  ],
  [
    "Gemfibrozil 300mg Capsule",
    "Gemfibrozil",
    6
  ],
  [
    "Sitagliptin + Simvastatin 100/20mg Tablet",
    "Sitagliptin + Simvastatin",
    35
  ],
  [
    "Saxagliptin 5mg Tablet",
    "Saxagliptin",
    22
  ],
  [
    "Saxagliptin + Metformin 5/500mg ER Tablet",
    "Saxagliptin + Metformin",
    24
  ],
  [
    "Canagliflozin 100mg Tablet",
    "Canagliflozin",
    32
  ],
  [
    "Repaglinide 1mg Tablet",
    "Repaglinide",
    5
  ],
  [
    "Repaglinide 2mg Tablet",
    "Repaglinide",
    8
  ],
  [
    "Bromocriptine QR 0.8mg Tablet",
    "Bromocriptine",
    10
  ],
  [
    "Vitamin A + D3 Capsule",
    "Vitamin A + D3",
    2
  ],
  [
    "Vitamin A 50000IU Softgel Capsule",
    "Retinol",
    3
  ],
  [
    "Vitamin B1 (Thiamine) 100mg Tablet",
    "Thiamine",
    2
  ],
  [
    "Vitamin B6 (Pyridoxine) 20mg Tablet",
    "Pyridoxine",
    1.5
  ],
  [
    "Zinc + Folic Acid Capsule",
    "Zinc + Folic Acid",
    3
  ],
  [
    "Ferrous Ascorbate + Folic Acid Tablet",
    "Ferrous Ascorbate + Folic Acid",
    8
  ],
  [
    "Calcium Lactate 300mg Tablet",
    "Calcium Lactate",
    1.5
  ],
  [
    "Cholecalciferol 400IU/ml Paediatric Drops 15ml",
    "Cholecalciferol",
    85
  ],
  [
    "Collagen Type II + Vitamin C Tablet",
    "Collagen Type II",
    25
  ],
  [
    "Astaxanthin 4mg Capsule",
    "Astaxanthin",
    20
  ],
  [
    "Spirulina 500mg Capsule",
    "Spirulina",
    8
  ],
  [
    "Clomipramine 25mg Tablet",
    "Clomipramine",
    4
  ],
  [
    "Imipramine 25mg Tablet",
    "Imipramine",
    2
  ],
  [
    "Fluvoxamine 50mg Tablet",
    "Fluvoxamine",
    10
  ],
  [
    "Desvenlafaxine 50mg ER Tablet",
    "Desvenlafaxine",
    14
  ],
  [
    "Bupropion 150mg SR Tablet",
    "Bupropion",
    12
  ],
  [
    "Aripiprazole 10mg Tablet",
    "Aripiprazole",
    12
  ],
  [
    "Amisulpride 100mg Tablet",
    "Amisulpride",
    12
  ],
  [
    "Lithium Carbonate 400mg SR Tablet",
    "Lithium Carbonate",
    5
  ],
  [
    "Oxcarbazepine 300mg Tablet",
    "Oxcarbazepine",
    10
  ],
  [
    "Gabapentin + Methylcobalamin 300/500mcg Tablet",
    "Gabapentin + Methylcobalamin",
    18
  ],
  [
    "Pregabalin + Methylcobalamin 75/500mcg Capsule",
    "Pregabalin + Methylcobalamin",
    20
  ],
  [
    "Betahistine 24mg Tablet",
    "Betahistine",
    16
  ],
  [
    "Levodopa + Carbidopa 100/25mg Tablet",
    "Levodopa + Carbidopa",
    8
  ],
  [
    "Procyclidine 5mg Tablet",
    "Procyclidine",
    2.5
  ],
  [
    "Eszopiclone 2mg Tablet",
    "Eszopiclone",
    8
  ],
  [
    "Melatonin 3mg Tablet",
    "Melatonin",
    8
  ],
  [
    "Hydroquinone + Tretinoin + Mometasone Cream 15gm",
    "Hydroquinone + Tretinoin + Mometasone",
    140
  ],
  [
    "Salicylic Acid 6% + Coal Tar Ointment 30gm",
    "Salicylic Acid + Coal Tar",
    90
  ],
  [
    "Eberconazole 1% Cream 15gm",
    "Eberconazole",
    110
  ],
  [
    "Amorolfine 0.25% Cream 15gm",
    "Amorolfine",
    130
  ],
  [
    "Ciclopirox Olamine 1% Cream 15gm",
    "Ciclopirox",
    95
  ],
  [
    "Pimecrolimus 1% Cream 10gm",
    "Pimecrolimus",
    320
  ],
  [
    "Gentamicin + Betamethasone Cream 15gm",
    "Betamethasone + Gentamicin",
    45
  ],
  [
    "Neomycin + Bacitracin Ointment 10gm",
    "Neomycin + Bacitracin",
    35
  ],
  [
    "Framycetin Sulphate 1% Cream 15gm",
    "Framycetin",
    40
  ],
  [
    "Erythromycin 2% Topical Gel 20gm",
    "Erythromycin",
    85
  ],
  [
    "Azelaic Acid 20% Cream 15gm",
    "Azelaic Acid",
    150
  ],
  [
    "Ofloxacin 0.3% Eye/Ear Drops 5ml",
    "Ofloxacin",
    55
  ],
  [
    "Besifloxacin 0.6% Eye Suspension 5ml",
    "Besifloxacin",
    140
  ],
  [
    "Azithromycin 1% Eye Drops 2.5ml",
    "Azithromycin",
    120
  ],
  [
    "Bepotastine 1.5% Eye Drops 5ml",
    "Bepotastine",
    160
  ],
  [
    "Alcaftadine 0.25% Eye Drops 3ml",
    "Alcaftadine",
    150
  ],
  [
    "Dorzolamide 2% Eye Drops 5ml",
    "Dorzolamide",
    180
  ],
  [
    "Latanoprost 0.005% Eye Drops 2.5ml",
    "Latanoprost",
    380
  ],
  [
    "Travoprost 0.004% Eye Drops 2.5ml",
    "Travoprost",
    400
  ],
  [
    "Prednisolone Acetate 1% Eye Drops 5ml",
    "Prednisolone Acetate",
    95
  ],
  [
    "Dexamethasone + Neomycin Eye/Ear Drops 5ml",
    "Dexamethasone + Neomycin",
    45
  ],
  [
    "Paradichlorobenzene + Benzocaine Ear Drops 10ml",
    "Paradichlorobenzene + Benzocaine",
    55
  ],
  [
    "Budesonide Nasal Spray 64mcg 120 Sprays",
    "Budesonide",
    220
  ],
  [
    "Ipratropium Bromide Nasal Spray 15ml",
    "Ipratropium Bromide",
    180
  ],
  [
    "Dutasteride 0.5mg Capsule",
    "Dutasteride",
    15
  ],
  [
    "Tolterodine 2mg Tablet",
    "Tolterodine",
    12
  ],
  [
    "Oxybutynin 5mg Tablet",
    "Oxybutynin",
    6
  ],
  [
    "Flavoxate + Ofloxacin Tablet",
    "Flavoxate + Ofloxacin",
    16
  ],
  [
    "Estriol 1mg Vaginal Cream 15gm",
    "Estriol",
    180
  ],
  [
    "Tranexamic Acid + Mefenamic Acid 500/250mg Tablet",
    "Tranexamic Acid + Mefenamic Acid",
    24
  ],
  [
    "Methylergometrine 0.125mg Tablet",
    "Methylergometrine",
    3
  ],
  [
    "Magnesium Sulfate 50% Injection 5ml",
    "Magnesium Sulfate",
    25
  ],
  [
    "Calcium Gluconate 10% Injection 10ml",
    "Calcium Gluconate",
    25
  ],
  [
    "Sodium Bicarbonate 7.5% Injection 25ml",
    "Sodium Bicarbonate",
    35
  ],
  [
    "Potassium Chloride 15% Injection 10ml",
    "Potassium Chloride",
    22
  ],
  [
    "Heparin Sodium 5000IU/ml Injection 5ml",
    "Heparin",
    380
  ],
  [
    "Atropine Sulphate 0.6mg/ml Injection",
    "Atropine",
    12
  ],
  [
    "Adrenaline 1mg/ml Injection",
    "Epinephrine",
    15
  ],
  [
    "Dopamine 200mg/5ml Injection",
    "Dopamine",
    65
  ],
  [
    "Norepinephrine 4mg/4ml Injection",
    "Norepinephrine",
    220
  ],
  [
    "Ceftazidime 500mg IV Injection",
    "Ceftazidime",
    135
  ],
  [
    "Cefepime 500mg IV Injection",
    "Cefepime",
    210
  ],
  [
    "Cefoperazone + Sulbactam 1gm IV Injection",
    "Cefoperazone + Sulbactam",
    260
  ],
  [
    "Cefazolin 1gm IV Injection",
    "Cefazolin",
    95
  ],
  [
    "Chloramphenicol 1gm IV Injection",
    "Chloramphenicol",
    55
  ],
  [
    "Clindamycin 600mg/4ml IV Injection",
    "Clindamycin",
    140
  ],
  [
    "Linezolid 600mg/300ml IV Infusion",
    "Linezolid",
    350
  ],
  [
    "Colistimethate 1MIU IV Injection",
    "Colistin",
    650
  ],
  [
    "Tigecycline 50mg IV Injection",
    "Tigecycline",
    1450
  ],
  [
    "Acyclovir 250mg IV Injection",
    "Acyclovir",
    240
  ],
  [
    "Amphotericin B 50mg IV Injection",
    "Amphotericin B",
    650
  ]
];

const EXTRA_COMPANIES: string[] = [
  "Square",
  "Beximco",
  "Incepta",
  "Renata",
  "Healthcare",
  "ACME",
  "Aristopharma",
  "Opsonin",
  "SK+F",
  "Drug International",
  "Popular",
  "Radiant",
  "Orion",
  "Beacon",
  "Ibn Sina",
  "Ziska",
  "General",
  "Navana",
  "Nuvista",
  "UniMed UniHealth",
  "Delta",
  "Silva",
  "Apex",
  "Alco",
  "Bio-Pharma"
];


export interface CatalogSeedMedicine {
  name: string;
  brand: string;
  generic: string;
  buyPrice: number;
  sellPrice: number;
  pcsPerBox: number;
}

let _cachedCatalog: CatalogSeedMedicine[] | null = null;

export function getBdMedicines(): CatalogSeedMedicine[] {
  if (_cachedCatalog) return _cachedCatalog;
  const list: CatalogSeedMedicine[] = [];
  const seen = new Set<string>();
  const push = (name: string, brand: string, generic: string, sellPrice: number) => {
    const k = `${String(name).trim().toLowerCase()}||${String(brand).trim().toLowerCase()}`;
    if (seen.has(k)) return;
    seen.add(k);
    const sp = Number(Number(sellPrice).toFixed(2));
    const bp = Number((sp * 0.88).toFixed(2));
    const isSinglePack = /syrup|susp|drops|gel|cream|ointment|shampoo|inhaler|spray|solution|vial|inj|infusion|iv|sachet|effervescent|rotacap|supp|lotion|mouthwash|rinse|pen|cartridge|ampoule|pill|combipack|powder|saline|hartmann|dextrose|mannitol/i.test(name);
    list.push({
      name,
      brand,
      generic,
      buyPrice: bp,
      sellPrice: sp,
      pcsPerBox: isSinglePack ? 1 : 10,
    });
  };

  for (const fam of FAMILIES) {
    for (const [name, brand, price] of fam.p) {
      push(name, brand, fam.g, price);
    }
  }

  for (const [label, generic, price] of EXTRA_GENERIC_PACKS) {
    for (const comp of EXTRA_COMPANIES) {
      push(`${label} (${comp})`, comp, generic, price);
    }
  }

  _cachedCatalog = list;
  return list;
}
