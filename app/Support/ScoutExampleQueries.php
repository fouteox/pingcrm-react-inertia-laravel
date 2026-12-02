<?php

declare(strict_types=1);

namespace App\Support;

use App\Models\Contact;

/**
 * Requêtes d'exemple de la page Scout, tirées des contacts du compte : les
 * données de démonstration sont aléatoires, une requête écrite en dur ne
 * trouverait rien. Les trois premières sont retenues parce que le LIKE n'y
 * répond pas, la dernière parce qu'il est seul à y répondre.
 */
final class ScoutExampleQueries
{
    /** Contacts examinés, pour borner le coût d'un chargement de page. */
    private const int SAMPLE_SIZE = 25;

    /** Mots trop répandus dans les noms d'organisation pour illustrer une recherche. */
    private const array COMMON_ORGANIZATION_WORDS = ['and', 'group', 'sons', 'inc', 'llc', 'ltd', 'plc'];

    /**
     * @return list<array{kind: 'typo'|'organization'|'full-name'|'fragment', query: string, source: string}>
     */
    public function for(int $accountId): array
    {
        $contacts = Contact::query()
            ->where('account_id', $accountId)
            ->with('organization')
            ->orderBy('id')
            ->limit(self::SAMPLE_SIZE)
            ->get();

        $examples = [];
        $usedContactIds = [];

        foreach (['typo', 'organization', 'full-name', 'fragment'] as $kind) {
            // Un contact par exemple tant que le compte en a assez, pour varier les requêtes.
            foreach ($contacts->sortBy(fn (Contact $contact): bool => in_array($contact->id, $usedContactIds, true)) as $contact) {
                $example = $this->example($kind, $contact);

                // Le fragment est fait pour être trouvé par le LIKE, les autres pour lui échapper.
                if ($example !== null && $this->likeMatches($accountId, $example['query']) === ($kind === 'fragment')) {
                    $examples[] = ['kind' => $kind, ...$example];
                    $usedContactIds[] = $contact->id;

                    break;
                }
            }
        }

        return $examples;
    }

    /**
     * @param  'typo'|'organization'|'full-name'|'fragment'  $kind
     * @return array{query: string, source: string}|null
     */
    private function example(string $kind, Contact $contact): ?array
    {
        return match ($kind) {
            'typo' => $this->typo($contact->first_name),
            'organization' => $this->organizationWord($contact->organization?->name),
            'full-name' => ['query' => $contact->name, 'source' => $contact->name],
            'fragment' => $this->emailDomain($contact->email),
        };
    }

    /**
     * Intervertit deux lettres au milieu du prénom, la faute de frappe la plus
     * courante. Typesense tolère une faute à partir de quatre lettres : le
     * seuil est pris un cran plus haut.
     *
     * @return array{query: string, source: string}|null
     */
    private function typo(string $name): ?array
    {
        $length = mb_strlen($name);

        if ($length < 5 || preg_match('/^\p{L}+$/u', $name) !== 1) {
            return null;
        }

        foreach ([intdiv($length, 2) - 1, intdiv($length, 2)] as $position) {
            $first = mb_substr($name, $position, 1);
            $second = mb_substr($name, $position + 1, 1);

            if ($second !== '' && mb_strtolower($first) !== mb_strtolower($second)) {
                return [
                    'query' => mb_substr($name, 0, $position).$second.$first.mb_substr($name, $position + 2),
                    'source' => $name,
                ];
            }
        }

        return null;
    }

    /**
     * Un mot entier du nom de l'organisation : Typesense découpe sur les
     * espaces, un mot à trait d'union ne se retrouverait pas par sa moitié.
     *
     * @return array{query: string, source: string}|null
     */
    private function organizationWord(?string $organization): ?array
    {
        foreach (preg_split('/\s+/', $organization ?? '') ?: [] as $word) {
            $word = mb_rtrim($word, ',.');

            if (preg_match('/^\p{L}{4,}$/u', $word) === 1 && ! in_array(mb_strtolower($word), self::COMMON_ORGANIZATION_WORDS, true)) {
                return ['query' => $word, 'source' => (string) $organization];
            }
        }

        return null;
    }

    /**
     * Le domaine de l'adresse : un fragment au milieu d'un mot, que le LIKE
     * trouve et qu'un index interrogé par début de mot ne trouve pas.
     *
     * @return array{query: string, source: string}|null
     */
    private function emailDomain(?string $email): ?array
    {
        $domain = str_contains($email ?? '', '@') ? mb_substr((string) $email, mb_strrpos((string) $email, '@') + 1) : '';

        return $domain === '' ? null : ['query' => $domain, 'source' => (string) $email];
    }

    private function likeMatches(int $accountId, string $query): bool
    {
        return Contact::query()->where('account_id', $accountId)->whereLikeSearch($query)->exists();
    }
}
