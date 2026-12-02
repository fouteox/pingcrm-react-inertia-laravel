import type { PageCatalog } from '@/hooks/use-page-translation';

const fr: PageCatalog = {
    'This page shows the search behind the CRM lists. Each query goes to Laravel Scout and to a plain SQL LIKE, and the two answers sit side by side.':
        "Cette page montre la recherche des listes du CRM. Chaque requête part vers Laravel Scout et vers un simple LIKE en SQL, et les deux réponses s'affichent côte à côte.",
    'Search your contacts': 'Cherchez dans vos contacts',
    'Results update as you type.': 'Les résultats se mettent à jour au fil de la frappe.',
    'Examples built from the contacts of your account:': 'Exemples construits à partir des contacts de votre compte :',
    'Two letters swapped in "{{source}}"': 'Deux lettres interverties dans « {{source}} »',
    'A word from the organization "{{source}}"': "Un mot de l'organisation « {{source}} »",
    'First and last name in one query': 'Prénom et nom dans la même requête',
    'The middle of "{{source}}"': 'Le milieu de « {{source}} »',
    'Type a query or pick an example to compare the two answers.': 'Saisissez une requête ou choisissez un exemple pour comparer les deux réponses.',
    'Laravel Scout': 'Laravel Scout',
    '<code>Contact::search()</code> on the indexed fields <code>first_name</code>, <code>last_name</code>, <code>email</code> and <code>organization_name</code>.':
        '<code>Contact::search()</code> sur les champs indexés <code>first_name</code>, <code>last_name</code>, <code>email</code> et <code>organization_name</code>.',
    'The search index is unavailable.': "L'index de recherche est indisponible.",
    'The LIKE column still answers because it only needs the database.':
        "La colonne LIKE répond toujours, elle n'a besoin que de la base de données.",
    Results: 'Résultats',
    'Search time': 'Temps de recherche',
    'This environment runs the <code>{{engine}}</code> driver, which filters the rows in PHP. It reports no search time, highlights nothing and tolerates no typo. Typesense does all three.':
        'Cet environnement utilise le pilote <code>{{engine}}</code>, qui filtre les lignes en PHP. Il ne mesure pas son temps de recherche, ne surligne rien et ne tolère aucune faute. Typesense fait les trois.',
    'No contact matches "{{query}}".': 'Aucun contact ne correspond à « {{query}} ».',
    'Only the first results are listed.': 'Seuls les premiers résultats sont listés.',
    'SQL LIKE': 'LIKE en SQL',
    database: 'base de données',
    "<code>LIKE '%…%'</code> on three columns of the <code>contacts</code> table, <code>first_name</code>, <code>last_name</code> and <code>email</code>.":
        "<code>LIKE '%…%'</code> sur trois colonnes de la table <code>contacts</code>, <code>first_name</code>, <code>last_name</code> et <code>email</code>.",
    'No row contains "{{query}}".': 'Aucune ligne ne contient « {{query}} ».',
    'How it works': 'Comment ça marche',
    '<strong>Typo tolerance.</strong> Typesense accepts one typo from four letters and two from seven. A LIKE needs the exact characters.':
        '<strong>Tolérance aux fautes.</strong> Typesense accepte une faute à partir de quatre lettres et deux à partir de sept. Un LIKE exige les caractères exacts.',
    '<strong>A denormalized document.</strong> The organization name is copied into each contact document, so one of its words finds the contacts without a join. The LIKE only sees the columns of its own table.':
        "<strong>Un document dénormalisé.</strong> Le nom de l'organisation est copié dans le document de chaque contact, si bien qu'un de ses mots retrouve les contacts sans jointure. Le LIKE ne voit que les colonnes de sa propre table.",
    '<strong>Several fields at once.</strong> A first name and a last name typed together match across two fields. A LIKE looks for the whole text inside a single column.':
        '<strong>Plusieurs champs à la fois.</strong> Un prénom et un nom saisis ensemble sont retrouvés dans deux champs. Un LIKE cherche le texte entier dans une seule colonne.',
    '<strong>Where the LIKE wins.</strong> It finds a fragment in the middle of a word, such as the domain of an email address. Typesense matches words and their beginnings.':
        "<strong>Là où le LIKE gagne.</strong> Il trouve un fragment au milieu d'un mot, comme le domaine d'une adresse e-mail. Typesense retrouve les mots et leurs débuts.",
    'The query only reads the documents of your account, in the active generation of the index. Every write goes through <code>SearchIndex::mutate</code>. One transaction saves the contact, bumps the search revision of the account and queues the indexing job. A worker then writes the document to Typesense, so a change shows up in search a moment after it is saved.':
        "La requête ne lit que les documents de votre compte, dans la génération active de l'index. Chaque écriture passe par <code>SearchIndex::mutate</code>. Une seule transaction enregistre le contact, incrémente la révision de recherche du compte et met en file le job d'indexation. Un worker écrit ensuite le document dans Typesense, et la modification apparaît dans la recherche un instant après son enregistrement.",
    'The same search answers the search field of the <contacts>Contacts</contacts> and <organizations>Organizations</organizations> lists.':
        'La même recherche répond au champ de recherche des listes <contacts>Contacts</contacts> et <organizations>Organisations</organizations>.',
};

export default fr;
