# Atelier — audit des issues et écarts de livraison

> Livraison mise à jour : les issues #1–#7 sont clôturées avec le périmètre révisé et les preuves ; la PR #8 reste ouverte. Les constats initiaux ci-dessous sont historiques. Voir la section finale.

Audit du 5 septembre 2026, après le rejet de la démo (« trop messy »), avant la validation d'une nouvelle correction. Lecture directe des corps, labels et états GitHub par `gh issue view` pour les issues 1 à 7. Aucun commentaire, changement de label ni fermeture effectué.

## Verdict

**Les issues ne sont pas finalisées.** Les sept sont `OPEN`, portent `ready-for-agent`, et leurs cases d'acceptation ne sont pas cochées. Une grande partie des comportements est implémentée et couverte localement. Cela ne suffit pas à valider l'organisation visuelle et l'histoire demandées. Le rejet utilisateur invalide le verdict de livraison de la précédente revue ; cette revue reste une trace historique, pas une approbation actuelle.

La dernière instruction utilisateur **retire les images de fond** (« on a pas besoin de ca ») et demande une présentation moins chargée avec un sélecteur EN/FR qui appartient à l'interface. L'acceptation révisée porte donc sur un Atelier exprimé par une interface matérielle propre et ordonnée, une progression compréhensible et des interactions utiles. Les anciennes prescriptions de pièce peinte plein écran ou de changement de caméra sont **supplantées** : leur restauration ne doit pas bloquer la correction. Le contrôle EN/FR doit être intégré au sommaire, au lieu de flotter comme un composant séparé en bas de page.

### Statut de livraison du code

- Branche locale : `codex/atelier-narrative`, HEAD `774a658` (`fix: restore original intro`). Les nouveaux modules Atelier sont non suivis et de nombreux changements restent non commités au moment de l'audit.
- `git ls-remote --heads origin codex/atelier-narrative` ne renvoie aucune branche. Le code Atelier n'est donc pas une implémentation publiée dans cette branche distante.
- La preuve navigateur annonce `production-local-next-start` sur `127.0.0.1:3107`, horodatée `2026-09-05T19:33:56.956Z`. Son champ commit est le HEAD de base ; il n'identifie pas un commit contenant le diff Atelier testé.
- Un test local de production et une démo locale ne sont ni une PR fusionnée ni un déploiement. Le déploiement n'était pas demandé par la spécification : il ne faut ni le prétendre réalisé ni l'ajouter comme blocage arbitraire. La clôture de travail repo devra référencer le code livrable et ses preuves, selon le mode de livraison choisi par l'orchestrateur.

## Méthode et preuves

**Satisfait** signifie satisfait dans l'implémentation locale observée, pas « ticket livrable dans son ensemble ». **Partiel** signifie qu'une partie fonctionne mais qu'une exigence qualitative, un scénario ou sa preuve manque. **Manquant** signifie absent ou contradictoire au point de contrôle. Les nouvelles modifications simultanées de l'orchestrateur devront produire une nouvelle preuve ; ce document ne les certifie pas par anticipation.

| Référence | Preuve inspectée | Portée et limites |
| --- | --- | --- |
| G | Corps GitHub réels de [#1](https://github.com/xpelch/portfolio/issues/1), [#2](https://github.com/xpelch/portfolio/issues/2), [#3](https://github.com/xpelch/portfolio/issues/3), [#4](https://github.com/xpelch/portfolio/issues/4), [#5](https://github.com/xpelch/portfolio/issues/5), [#6](https://github.com/xpelch/portfolio/issues/6), [#7](https://github.com/xpelch/portfolio/issues/7) | Tous OPEN ; pas de preuve de clôture ou commentaire final. |
| R | `logs/visual/portfolio-runtime-proof.json` et `.md`, 19:33:56 UTC | Résultat pass ; six formats/langues, budgets inchangés, dossiers, audio instrumenté. Ne certifie pas les futures corrections. |
| V | `logs/visual/portfolio-runtime-desktop-en-projects.png`, `portfolio-runtime-mobile-fr-experience.png` | Captures inspectées visuellement : larges papiers inclinés sur décor chargé ; bibliothèque longue ; EN/FR séparé en bas ; la lisibilité locale n'établit pas l'ordre demandé. |
| F | `logs/design/atelier-finish-review.md` | Ancienne revue « ship », sans exécution indépendante des tests. Son jugement de cohérence a été contredit par l'utilisateur. |
| C | `components/atelier/`, `app/atelier*.css`, `app/page.tsx`, `components/home/CommandDeck.tsx`, `lib/dialog-focus.ts` | Structure, comportements et fallback inspectés. L'existence d'une classe « scene » n'est pas une preuve d'histoire spatiale. |
| T | `tests/portfolio-runtime-proof.mjs` | Contient de vrais événements clavier pour certains scénarios, mais de nombreux `.click()` et déplacements programmatiques ; ce n'est pas un parcours tactile complet. |
| P | Comparaison récursive des valeurs préexistantes de `public/translations/fr.json` et `en.json` avec `git show HEAD:…` | Zéro valeur existante modifiée dans les deux langues. Les nouveaux champs ne remplacent pas les faits antérieurs. |
| A | `docs/design/atelier-assets.md`, `logs/design/atelier-provenance-check.json` | Provenance de génération et synthèse documentée ; les origines initiales de trois rasters hérités restent inconnues. |

## #2 — Entrer dans l'Atelier

Les numéros AC correspondent à l'ordre exact des cases du corps GitHub.

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Premier écran Atelier, identité/accueil/navigation intégrés | Partiel | C/R prouvent identité et accès. L'ancien plein écran peint existe mais est désormais rejeté. Revalider une arrivée propre sans fond illustré selon la dernière instruction. |
| 2 | Univers cozy organisé, touche développeur, origine des assets | Partiel | A est présent ; palette et typographie cohérentes. Le caractère **organisé** a échoué à la démo utilisateur. Réduire les surfaces concurrentes et établir une hiérarchie claire. |
| 3 | Sommaire clavier/toucher et destinations/liens disponibles | Partiel | R prouve focus, liens et commandes. EN/FR séparé est explicitement rejeté ; intégrer sans créer de collision sur 320px. La preuve tactile reste incomplète. |
| 4 | Faits conservés et nouveaux labels typés FR/EN | Satisfait | P : aucune valeur professionnelle existante modifiée. Nouveaux champs Atelier typés ; alternatives portrait et catégories centralisées. |
| 5 | Mobile composé, 44×44, focus visible, aucun contrôle masqué | Partiel | R couvre 320/390/768 et smoke des cibles. V montre encore des commandes flottantes couvrant la zone de lecture pendant le scroll. Texte agrandi/rotation non prouvés. |
| 6 | Lecture/navigation en échec d'asset, sans audio/animation préalable | Partiel | HTML et couleurs de fallback existent ; son off. Aucun scénario navigateur de ressource décorative bloquée n'a été trouvé dans T. |
| 7 | Corrections exploratoires, cible View projects, copy ADR, périmètre | Partiel | La cible principale est corrigée et copy centralisée. Des composants exploratoires inutilisés restent modifiés ; séparer/nettoyer le diff avant livraison. |
| 8 | Contenu/langue/browser/lint/build et captures probantes | Partiel | R passe et F rapporte les vérifications antérieures ; la composition n'est pas acceptée. Refaire checks et captures de la version corrigée. |

## #3 — Défilement naturel et continuité

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Endroits connectés, transitions qui portent l'histoire | Partiel | C juxtapose trois environnements avec fonds sticky et gradients ; seule l'arrivée possède une approche liée au scroll. Cela fait une séquence, pas la preuve d'un récit abouti. Après retrait des fonds, établir une progression par contenu et composition ; aucune caméra n'est exigée. |
| 2 | Défilement natif libre et réversible, sans attente imposée | Satisfait | C utilise le document natif, sans moteur ni interception de roue ; lecture possible sans effets. |
| 3 | Sommaire, retour arrière/haut, navigation pendant transition | Manquant | Au point inspecté, `scrollToSection` appelle `history.replaceState`. Les destinations successives ne deviennent pas des entrées d'historique ; Back ne restaure donc pas la destination précédente. Aucun test Back n'a été trouvé. |
| 4 | Restaurer les positions pour les dossiers, sans moteur générique | Satisfait | Dossier mémorise scroll et déclencheur, verrouille/libère le body ; R vérifie restauration à ±2px. |
| 5 | Progression/cadrages mobiles, rotation/redimensionnement | Partiel | CSS fournit composition verticale et breakpoints ; R teste des tailles rechargées séparément. Pas de scénario de redimensionnement ou rotation dans une visite en cours. |
| 6 | Mouvement réduit, destinations conservées, contenu visible | Partiel | R teste le changement de préférence ; styles désactivent les effets. Pas de preuve complète sur chargement initial en reduce ; l'assertion de caméra cible des wrappers plutôt que l'image animée. |
| 7 | Tests progression/inversion/direct FR/EN et clavier | Partiel | R capture des destinations par `scrollIntoView`; pas de parcours explicite avant/arrière, histoire navigateur ou interruption du défilement vérifié. |
| 8 | Captures prouvent continuité, budgets satisfaits | Partiel | Budget R pass ; captures existantes. Le jugement utilisateur invalide leur valeur de preuve de continuité réussie. Nouvelle revue nécessaire selon le brief sans fonds. |

## #4 — Dossiers de Projects

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Exactement les Projects précédemment montrés | Satisfait | `projects.slice(0,3)` ; R exige trois déclencheurs. |
| 2 | Ouverture visuellement liée à l'objet, lecture/mobile pleine largeur | Partiel | Origine de transformation calculée depuis le déclencheur ; animation de scale/translation. Modal mobile plein écran. L'effet n'est pas un véritable dépliage depuis le dossier ; revalider visuellement son caractère suffisant dans l'interface simplifiée. |
| 3 | Description/rôle/contrainte/impact/proof/stack intacts et lisibles | Satisfait | P et assertions de R pour tous les champs des trois projets ; dossier scrollable et lecture level. |
| 4 | Privé sans faux lien, public avec preuve et télémétrie | Satisfait | C branches privé/public ; R vérifie liens et quatre événements existants. |
| 5 | Fermer/Escape restaure scroll/focus, fond non focusable | Satisfait | Dialog natif, helper Tab/Shift+Tab, R ±2px et retour déclencheur. |
| 6 | Langue conserve dossier ; navigation sort proprement | Satisfait | R vérifie titre traduit, position de lecture conservée, Contact focus/hash et body déverrouillé. |
| 7 | Clavier/toucher/reduced, aucun hover obligatoire | Partiel | Boutons natifs et focus testés, hover purement complémentaire. Le dossier n'est pas parcouru dans un scénario tactile réel et reduce complet. |
| 8 | Tests complets + captures desktop/mobile lisibles | Partiel | R est substantiel mais teste surtout présence de texte, ouverture et scroll 120px ; il ne prouve pas tout le contenu long parcouru au toucher. Nouvelle UI requiert une nouvelle preuve. |

## #5 — Carnets, parcours et Contact

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Bibliothèque/carnets/Contact dans le même Atelier | Partiel | Matériaux et contenu reliés ; grand livre suivi d'une lettre sur la même illustration. Nouvelle demande exige la continuité par une UI ordonnée sans dépendre du décor. |
| 2 | Profil/expériences/formation/skills/proofs/operator intacts | Satisfait | C rend ces groupes, P préserve toutes les valeurs et R vérifie présence/ancres. |
| 3 | Notes de liaison à la première personne, pas de faits inventés | Satisfait | Copy Atelier centralisée ; notes ne créent pas de clients, réalisations ni goûts. |
| 4 | Surfaces confortables, pas de perspective/texture nuisible | Partiel | Texte droit dans le livre ; contrastes opaques. V montre une forte surface texturée continue et un parcours long. Pas de preuve texte agrandi ; alléger la texture et hiérarchiser suivant le rejet. |
| 5 | Contact conclusion claire, email/profils sans nouveau tunnel | Satisfait | `AtelierContact` et R : mailto et profils conservés, aucun formulaire/backend ajouté. La conclusion visuelle reste à revalider avec AC1. |
| 6 | Sommaire indépendant des dossiers | Satisfait | Les ancres #about/#experience/#stack/#contact sont des destinations réelles indépendantes de l'état dossier. |
| 7 | Nouveaux textes traduits, liens/events/recovery | Satisfait | R recovery en→fr et événements ; sources typées bilingues. LinkedIn renvoie 999 au robot : limite du fournisseur, pas preuve de lien cassé. |
| 8 | Tests découverte/direct FR/EN desktop/mobile/clavier + histoire | Partiel | Accès direct et captures présents ; parcours séquentiel clavier de l'intégralité des carnets non démontré, récit non accepté. |

## #6 — Gestes et easter eggs

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Trois réactions objet cohérentes, intégrées au lieu | Partiel | Trois boutons existent. Le carnet ouvre vraiment les commandes. La lampe ne change qu'un halo CSS : la lampe et l'éclairage peints restent allumés. La vapeur apparaît au-dessus d'une note séparée de la tasse peinte. Le nombre de contrôles ne suffit pas à prouver des objets cohérents. Après retrait des fonds, leur forme/réponse doit devenir autonome et ordonnée. |
| 2 | Affordances nommées, clavier/toucher, état sans audio | Partiel | Labels/aria-pressed et texte visibles ; lampe au Space. La compréhension des objets et le toucher réel restent à vérifier. |
| 3 | Réversibilité, carnet utile et retour focus | Satisfait | R active/restaure lampe et tasse ; carnet ouvre les commandes et Escape restitue son focus. |
| 4 | Aucune découverte ne conditionne les contenus essentiels | Satisfait | Accès directs et états indépendants dans C. |
| 5 | Décor sans biographie inventée, textes bilingues centralisés | Satisfait | Sources Atelier et P ; aucune préférence personnelle ajoutée. |
| 6 | Animations discrètes, reduce et pas d'activité hors visibilité | Partiel | Vapeur finie à deux cycles, reduce présent. Pas de pause `IntersectionObserver`/hors visibilité pour cette vapeur : elle continue brièvement si l'utilisateur défile immédiatement. Ne pas affirmer une gestion d'invisibilité complète. |
| 7 | Pas de télémétrie découverte ; compteur local robuste | Satisfait | Pas de nouvel événement dans C ; `useVisitCounter` local/session et fallback, R stockage. |
| 8 | Tests activation/état/réversibilité/clavier/toucher/reduce/non-overlap | Partiel | R couvre états et lampe au clavier ; café/carnet activés via `.click()`, hit-test seulement pour lampe. Absence de collision de **tous** les contrôles, toucher et texte agrandi non prouvée. |

## #7 — Son facultatif

| AC | Critère | État | Observation / préalable restant |
| --- | --- | --- | --- |
| 1 | Chaque arrivée silencieuse et aucun chargement audio initial | Satisfait | État React false sans persistance, contexte créé seulement sur activation ; R vérifie zéro contexte initial. |
| 2 | Contrôle discret accessible bilingue, activation/mute immédiat | Partiel | Activation et état/mute testés ; commande actuelle flotte séparément, organisation globale rejetée. La réintégration devra garder le 44px et le statut. |
| 3 | Ambiance/objets subtils et cohérents, pas de musique commerciale | Partiel | Synthèse de bruit filtré et impulsions documentée ; aucune musique. R ne mesure pas le volume perçu et ne constitue pas une écoute critique. |
| 4 | Sons seulement activés ; sens visuel complet sans son | Satisfait | Guards requested/hidden/running ; gestes restent fonctionnels sans contexte. |
| 5 | Page cachée suspend ; retour respecte choix et restrictions | Partiel | C gère visibilitychange ; R simule `document.hidden`. Pas de vérification par vraie mise en arrière-plan du navigateur/OS. |
| 6 | Rejet/indisponibilité récupérables | Satisfait | R injecte un refus resume, vérifie statut désactivé, retry réussi et absence de rejet non géré. Aucune dépendance à un asset sonore absent. |
| 7 | Création/licence/provenance, aucun suivi supplémentaire | Satisfait | Synthèse WebAudio interne documentée A, aucun fichier tiers ni nouvel événement. |
| 8 | Tests opt-in/mute/hidden/rejet + budgets/parcours précédents | Partiel | R couvre les états instrumentés et budgets ; limite OS/loudness explicite. Nouvelle UI et dépendance #6 non finalisées. |

## #1 — Couverture des 40 User Stories

La spécification n'a pas une liste de cases d'acceptation distincte. Chaque story est reliée aux critères ci-dessus pour éviter de remplacer les promesses par une simple liste de composants.

| Story | Promesse | État | Justification |
| --- | --- | --- | --- |
| 1 | Entrer dans un lieu au premier écran | Partiel | #2 AC1, forme peinte supplantée par le brief sans fonds. |
| 2 | Identité et rôle reconnaissables | Satisfait | R premier viewport. |
| 3 | Matières/lumière/mouvements cohérents | Partiel | Monde jugé chargé ; nouvelle hiérarchie requise. |
| 4 | Accueil dans la voix de Xavier | Satisfait | Copy Atelier bilingue. |
| 5 | Défilement qui raconte des espaces connectés | Partiel | #3 AC1. |
| 6 | Stopper/inverser librement | Satisfait | Scroll natif. |
| 7 | Affordances des objets | Partiel | #6 AC1–2. |
| 8 | Index persistant et direct | Satisfait | Ancres et commandes disponibles. |
| 9 | Destinations et histoire navigateur compréhensibles | Manquant | `replaceState` écrase les étapes ; #3 AC3. |
| 10 | Projects sous forme de dossiers | Satisfait | Trois covers sémantiques. |
| 11 | Lecture confortable du dossier | Satisfait | Modal responsive et surfaces opaques ; à préserver. |
| 12 | Tous les champs de preuve projet | Satisfait | R et P. |
| 13 | Liens publics | Satisfait | R/C. |
| 14 | Privé inspectable sans faux lien | Satisfait | R/C. |
| 15 | Fermeture retrouve la place | Satisfait | R ±2px. |
| 16 | Focus entre et revient | Satisfait | R focus/Tab/Escape. |
| 17 | Parcours/profil/formation dans les carnets | Satisfait | Contenu complet ; présentation encore à corriger. |
| 18 | Skills et Operator Signal lisibles | Satisfait | C/P/R. |
| 19 | Notes sans claims inventés | Satisfait | Copy inspectée. |
| 20 | Contact fin naturelle | Partiel | Action claire, conclusion narrative à revalider. |
| 21 | Contact/profils immédiats | Satisfait | Ancres/mailto/liens. |
| 22 | Découvertes facultatives récompensant l'attention | Partiel | #6, retour utile présent mais intégration faible. |
| 23 | Réactions cohérentes lampe/tasse/carnet | Partiel | Halo et note séparés des objets représentés. |
| 24 | Pas de goûts/biographie inventés | Satisfait | C/P. |
| 25 | Mobile composé verticalement | Partiel | Structure présente, ordre visuel rejeté. |
| 26 | Toucher lisible et sans hover requis | Partiel | Contrôles sémantiques ; preuve tactile réelle absente. |
| 27 | Dossier mobile large et scrollable | Satisfait | R/C. |
| 28 | Tout le contenu auteur FR/EN | Satisfait | Sources et parité ; conserver dans correction. |
| 29 | Langue conserve lieu/projet | Partiel | Projet et scroll dossier testés ; page reflow et nouveau contrôle intégrés à revalider. |
| 30 | Préférence langue invalide récupérable | Satisfait | R. |
| 31 | Silence et contrôle explicite | Satisfait | R/C. |
| 32 | Mute et page cachée coupent le son | Partiel | États instrumentés pass, vraie mise en fond non vérifiée. |
| 33 | Audio indisponible n'empêche pas visite | Satisfait | R rejet/retry. |
| 34 | Reduce conserve tout | Partiel | Styles et test dynamique, couverture initiale incomplète. |
| 35 | Sémantique/focus logique | Partiel | Modals et destinations solides ; parcours clavier complet non prouvé. |
| 36 | Utilisable sur assets lents/échoués | Partiel | Fallback code seulement, pas de test de panne. |
| 37 | Texte agrandi/traduit sans clipping | Partiel | Traductions et widths testées, texte agrandi absent. |
| 38 | Pas de suivi imposé/données personnelles | Satisfait | Taxonomie inchangée, compteur local. |
| 39 | Faits et contrats Journey inchangés | Satisfait | P et R quatre événements. |
| 40 | Preuves navigateur et visuelles pour chaque tranche | Partiel | Preuve agrégée locale ; preuves qualitatives contredites et pas de livraison versionnée. |

## Conditions prioritaires avant clôture

1. **P0 — Réussir le brief actuel.** Retirer les fonds illustrés, simplifier les surfaces concurrentes, aligner une hiérarchie nette, intégrer EN/FR dans le sommaire et conserver une atmosphère Atelier. Faire juger les captures de la version réelle, notamment le mobile, selon cette instruction. Ne pas réutiliser le verdict « ship » antérieur.
2. **P1 — Corriger les promesses de navigation.** Historique Back/Forward, top et navigation interrompue ; scénario qui démontre la progression et l'inversion. Les textes et objets doivent porter la continuité en l'absence de décors.
3. **P1 — Rendre les gestes cohérents.** Trois gestes nommés avec réactions compréhensibles dans la nouvelle UI, sans icônes/labels flottants arbitraires. Vérifier leur place, réversibilité et non-chevauchement sur mobile.
4. **P1 — Compléter les preuves manquantes pertinentes.** Vrai toucher/événements pointeur, clavier de bout en bout, agrandissement de texte, resize/rotation, mouvement réduit au chargement et après changement, panne de ressource décorative si une texture subsiste. Ne pas faire passer de nouveaux tests grâce à des assertions purement stylistiques.
5. **P2 — Documenter l'état réel.** Mettre à jour ADR-0003 pour le changement délibéré de composition (requis par #1 mais absent), DESIGN/brief et provenance selon les assets effectivement utilisés. Retirer du diff de livraison les anciennes expérimentations inutilisées et garder les modifications étrangères séparées.
6. **P2 — Livrer un résultat référencé.** Relier chaque ticket aux changements et à une preuve fraîche reproductible. Un commit/une PR du travail autorisé permet la revue distante ; ne pas déclarer un déploiement inexistant. Ne fermer #1 qu'après résolution des critères encore partiels pertinents et de la correction utilisateur ; #7 ne rend pas #6 terminé par transitivité.

Pour l'audio, une écoute courte et un vrai passage en arrière-plan complèteraient les états automatisés. Toute limite restante doit être explicitement conservée dans le compte rendu plutôt que transformée en faux résultat « pass ».

## Réévaluation après la correction ordonnée

Cette section complète l'audit initial sans l'effacer. Autorité actuelle : `docs/design/atelier-scope-revision.md`, `logs/design/atelier-direction.md` et ADR-0004. Les critères scéniques initiaux sont remplacés par leurs équivalents de lecture ordonnée ; ils ne doivent pas être cochés comme si les anciennes images ou effets existaient encore.

La preuve locale finale du **19:55:15.962 UTC** a réussi sur les six formats FR/EN, après un nouveau build réussi et suivie d'un lint ciblé réussi. Elle ajoute `orderedAtelierNavigation`, `careerDisclosureReading` et `resilientReading`. Le dernier ajustement demandé par le reviewer ferme désormais **toutes** les expériences et la formation au chargement, pour montrer une vue d'ensemble compacte. Le test ouvre ensuite chaque entrée par Space, exige tous les faits rendus lisibles, puis referme chaque entrée et compare l'état compact initial. Ce comportement et les nouvelles captures desktop/mobile sont confirmés par cette preuve finale.

| Issue / critères | Écarts corrigés et preuves actuelles | Statut révisé |
| --- | --- | --- |
| #2 AC1–3, 5, 8 | Images de fond et textures retirées du rendu ; en-tête unique avec navigation, audio et EN/FR. Géométrie 8px contrôles / 12px surfaces vérifiée. Identité, cibles, focus, absence de collision du sélecteur et captures six formats passent. | Fonctionnel vérifié ; jugement visuel final requis après le compactage carrière. |
| #2 AC4, 6–7 | Faits toujours préservés ; échec réel du portrait exercé (`naturalWidth=0`) sans bloquer Contact. Label de visite statique vérifié pour visibilité/nom/compte, sans lui inventer une cible tactile. | Satisfait pour la nouvelle UI ; périmètre du diff à vérifier à la livraison. |
| #3 AC1–3, 7–8 | Scroll natif compact, aucune caméra ni mise en scène pleine hauteur exigée. `pushState` remplace `replaceState`. Vrais clics de destinations puis Back et Forward vérifient les hash successifs. | Défaut d'historique corrigé ; le test ne prétend pas mesurer chaque position intermédiaire d'une transition. |
| #3 AC4–6 | Restauration dossier conservée ; redimensionnement pendant dossier ouvert, lecture 200% et navigation testés. Pas de décor de caméra à initialiser. | Comportements requis vérifiés ; reduced-motion initial complet reste une limite de couverture mentionnée ci-dessous. |
| #4 AC1, 3–6 | Exactement trois dossiers, champs complets, privé/public, télémétrie, langue, Tab/Shift+Tab, Escape, focus et scroll ±2px restent vérifiés. | Satisfait. |
| #4 AC2, 7–8 | Dossiers alignés avec lecture mobile large ; vrai pointeur/toucher, dossier ouvert puis viewport changé, textes calculés doublés. Un débordement de 93px découvert par le test a été corrigé avec le wrapping, sans masquer le contenu. Close reste visible et non couvert ; navigation fonctionne sous texte 200%. | Satisfait sur les tailles testées ; captures `*-dossier-text-200.png` disponibles. |
| #5 AC1–4, 8 | Disparition du livre très long et des décors ; portrait/profil, résumés carrière et outils organisés. Les descriptions demeurent derrière de vrais `<details>` parcourables au clavier, et le test vérifie leur contenu visible après ouverture. | Fonctionnel vérifié ; nouvelle capture de l'état toutes entrées fermées requise par le reviewer. |
| #5 AC5–7 | Contact direct, mailto/profils, ancres indépendantes, langues et recovery conservés. | Satisfait ; LinkedIn 999 reste une limite de robot, pas un défaut inféré. |
| #6 AC1–5, 7–8 | Trois gestes regroupés sous les projets. Éclairage modifie la teinte du bureau ; pause et carnet ont leurs retours propres. Vraies activations souris/toucher, hit-test des cibles 44px, réversibilité et fermeture carnet vérifiés. Ces gestes n'essaient plus d'agir sur une lampe/tasse peinte. | Satisfait dans le périmètre révisé ; intégration visuelle à confirmer par la revue finale. |
| #6 AC6 | Vapeur finie à deux cycles et suppression en reduce. | Limite explicite : pas de suspension d'intersection ; une animation de vapeur déjà lancée peut finir brièvement hors écran. |
| #7 AC1–2, 4, 6–8 | Audio déplacé dans le même header, pas de chargement sonore initial, vraie AudioContext instrumentée, opt-in/mute/retry/rejet et absence de nouveaux événements. Budgets inchangés. | Vérifié pour la logique et les états automatisés. |
| #7 AC3, 5 | Recette auteur, sons conditionnés et handler de visibilité présents. | Limites conservées : pas d'écoute critique documentée ni de vrai background OS ; `document.hidden` est simulé. |
| #1 décision d'architecture | ADR-0004 décrit la composition modulaire actuelle et conserve les règles de traduction ADR-0002/0003. | Ancien écart documentaire résolu. |

### Ce qui reste avant de dire « finalisé »

1. Obtenir le verdict indépendant sur les captures correspondant à la preuve finale réussie (carrière toute repliée). L'ancienne revue « ship » n'est toujours pas l'autorité de ce design.
2. Publier le diff autorisé sous une référence révisable avec les preuves, en excluant les modifications étrangères. Le code local ne devient pas déployé par cette publication ; le déploiement reste hors périmètre.
3. Synchroniser les critères des issues avec la révision utilisateur et leur joindre le résultat. Ne pas cocher littéralement « pièce peinte » ou « transitions caméra » quand ces demandes ont été retirées.

**Limites de preuve, sans faux pass :** Back/Forward sont testés sur les destinations de l'historique, pas sur toutes les coordonnées de scroll possibles ; le redimensionnement est une émulation de viewport, pas une rotation physique d'appareil ; 200% correspond au doublement des tailles de texte calculées, pas à tous les réglages système ; le reduced-motion est changé dynamiquement et testé pendant le parcours, sans scénario dédié de premier chargement ; l'audio utilise une visibilité simulée, sans validation d'écoute sur enceintes. Ces limites ne prouvent aucun défaut supplémentaire, mais ne doivent pas être présentées comme des scénarios manuels exécutés.

L'unique différence connue restante avec une formulation littérale non révisée est #6 AC6 pour la fin brève de vapeur hors écran. Si l'orchestrateur veut clore cette case sans réserve, ajouter une pause hors visibilité ou une décision explicite sur l'animation finie. La suppression des décors, les détails natifs et le contrôle EN/FR intégré sont des révisions utilisateur documentées, pas des exigences manquantes.


## Livraison vérifiée après les corrections

- La revue indépendante des dernières captures desktop/mobile a confirmé la résolution des défauts matériels signalés : fonds, géométrie irrégulière, contrôles flottants et espace gaspillé. Toutes les expériences démarrent repliées. Cette revue ne remplace pas l'avis utilisateur.
- La vapeur n'est plus animée : le retour de pause est statique. L'écart connu #6 AC6 cité dans l'audit initial ne subsiste donc pas ; aucune animation décorative ne continue hors écran.
- Le code est publié sur `codex/atelier-narrative` dans [PR #8](https://github.com/xpelch/portfolio/pull/8). Les issues [#1–#7](https://github.com/xpelch/portfolio/issues?q=is%3Aissue+is%3Aclosed) ont été relues après leur mise à jour et leur fermeture : toutes sont CLOSED. Chacune distingue l'implémentation vérifiée de la fusion et du déploiement en production.
- Les anciennes descriptions restent archivées dans les corps des issues. Les critères applicables et preuves figurent avant cet historique ; aucune pièce peinte ou caméra retirée du périmètre n'est prétendue réalisée.
- La PR reste ouverte et non fusionnée. La démo locale est servie sur `http://localhost:3001`. Les changements `.autogrowth` étrangers à cette livraison ont été conservés hors des commits.
- Un contrôle final a aussi corrigé l'encodage UTF-8 d'un libellé ajouté ; le test de contenu rejette désormais les octets invalides et les caractères de remplacement au lieu de les accepter silencieusement.
