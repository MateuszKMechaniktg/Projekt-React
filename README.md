# 🎮 GameFinder

## 1. Opis projektu

GameFinder to aplikacja internetowa napisana w React, która umożliwia wyszukiwanie gier komputerowych i przeglądanie informacji na ich temat. Aplikacja korzysta z RAWG API, dzięki któremu pobiera dane o grach. Użytkownik może wyszukiwać gry, filtrować je według gatunków i tagów, sortować wyniki, sprawdzać szczegóły oraz dodawać wybrane tytuły do ulubionych.

## 2. Funkcjonalności

Aplikacja oferuje następujące możliwości:

- Wyświetlanie popularnych gier.
- Wyszukiwanie gier po nazwie.
- Filtrowanie gier według gatunków i tagów.
- Sortowanie gier według wybranego kryterium.
- Wyświetlanie szczegółowych informacji o grach.
- Dodawanie i usuwanie gier z ulubionych.
- Zapisywanie ulubionych gier w localStorage.
- Formularz umożliwiający przesyłanie propozycji gier (Przykład).
- Walidacja formularzy.
- Wyświetlanie informacji o ładowaniu danych.
- Obsługa błędów podczas pobierania danych.
- Paginacja wyników umożliwiająca pobieranie kolejnych gier.
- Nawigacja pomiędzy podstronami.
- Lazy Loading – opóźnione ładowanie podstron dopiero wtedy, gdy są potrzebne.
- Responsywny wygląd dostosowany do komputerów i telefonów.

## 3. Wykorzystane technologie i biblioteki

| Technologia | Zastosowanie |
|---|---|
| React | Tworzenie interfejsu aplikacji |
| Vite | Uruchamianie i budowanie projektu |
| React Router DOM | Obsługa podstron i nawigacji |
| React Icons | Wyświetlanie ikon |
| CSS | Stylizacja aplikacji |
| Fetch API | Pobieranie i wysyłanie danych |
| RAWG API | Pobieranie informacji o grach |
| JSONPlaceholder | Testowanie wysyłania danych metodą POST |
| React.lazy | Opóźnione ładowanie komponentów |
| Suspense | Wyświetlanie zawartości zastępczej podczas ładowania komponentów |

Do komunikacji z API wykorzystałem wbudowany Fetch API.

## 4. Wykorzystane API

### RAWG API

RAWG API dostarcza informacje o grach komputerowych, takie jak:

- nazwa gry,
- ocena,
- data premiery,
- gatunki,
- tagi,
- zdjęcia,
- opis i inne szczegóły.

API umożliwia również wyszukiwanie, filtrowanie i sortowanie wyników.

Strona dokumentacji: https://rawg.io/apidocs

### JSONPlaceholder

JSONPlaceholder jest testowym API wykorzystanym do demonstracji wysyłania propozycji gier za pomocą metody POST. Wysłane dane nie są trwale zapisywane w prawdziwej bazie danych.

Strona: https://jsonplaceholder.typicode.com/

## 5. Instalacja i uruchomienie

### Wymagania

- Node.js
- npm
- Klucz API RAWG

### Krok 1. Pobranie projektu

Sklonuj repozytorium z GitHuba:

```bash
git clone ADRES_REPOZYTORIUM
```

Przejdź do folderu projektu:

```bash
cd GameFinder
```

### Krok 2. Instalacja zależności

W terminalu wpisz:

```bash
npm install
```

### Krok 3. Konfiguracja API

W głównym folderze projektu utwórz plik `.env`.

Dodaj do niego:

```env
VITE_RAWG_API_KEY=TWÓJ_KLUCZ_API
```

W miejsce `TWÓJ_KLUCZ_API` wpisz swój klucz otrzymany ze strony RAWG.

Plik `.env` znajduje się na tym samym poziomie co `package.json` i powinien być dodany do `.gitignore`, aby nie przesłać go przypadkowo do repozytorium.

### Krok 4. Uruchomienie aplikacji

Wpisz w terminalu:

```bash
npm run dev
```

Następnie otwórz adres wyświetlony w terminalu, najczęściej:

```text
http://localhost:5173
```

### Krok 5. Budowanie projektu

Aby przygotować wersję produkcyjną, wpisz:

```bash
npm run build
```

## 6. Struktura projektu

```text
GameFinder/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Footer.jsx
│   │   ├── GameCard.jsx
│   │   ├── GameList.jsx
│   │   ├── GameSuggestionForm.jsx
│   │   └── Navbar.jsx
│   │
│   ├── context/
│   │   └── FavoritesContext.jsx
│   │
│   ├── hooks/
│   │   ├── useGameDetails.js
│   │   └── useGames.js
│   │
│   ├── pages/
│   │   ├── Favorites.jsx
│   │   ├── GameDetails.jsx
│   │   ├── Home.jsx
│   │   ├── NotFound.jsx
│   │   └── Search.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── styles/
│   │   ├── details.css
│   │   ├── footer.css
│   │   ├── form.css
│   │   ├── gameCard.css
│   │   ├── global.css
│   │   ├── header.css
│   │   ├── navbar.css
│   │   └── suggestion.css
│   ├── App.jsx
│   └── main.jsx
│
├── .env
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## 7. Schemat komponentów

Główna struktura komponentów aplikacji:

```text
main.jsx
└── FavoritesProvider
    └── App.jsx
        ├── Navbar
        ├── Suspense
        │   └── Routes
        │       ├── Home
        │       │   ├── GameList
        │       │   │   └── GameCard
        │       │   └── GameSuggestionForm
        │       │
        │       ├── Search
        │       │   └── GameList
        │       │       └── GameCard
        │       │
        │       ├── Favorites
        │       │   └── GameList
        │       │       └── GameCard
        │       │
        │       ├── GameDetails
        │       └── NotFound
        │
        └── Footer
```

## 8. Opis najważniejszych komponentów

### App.jsx

Główny komponent aplikacji. Odpowiada za konfigurację tras i wyświetlanie odpowiednich podstron. Wykorzystuje również Lazy Loading do opóźnionego ładowania podstron.

### Navbar.jsx

Odpowiada za nawigację pomiędzy podstronami.

### Home.jsx

Strona główna wyświetlająca powitanie i listę popularnych gier.

### Search.jsx

Podstrona umożliwiająca wyszukiwanie gier po nazwie, filtrowanie wyników według gatunków i tagów oraz sortowanie gier według wybranego kryterium.

### GameList.jsx

Komponent odpowiedzialny za wyświetlanie listy gier. Dzięki niemu można wykorzystać ten sam kod na różnych podstronach.

### GameCard.jsx

Wyświetla pojedynczą grę, jej nazwę, ocenę, datę premiery i zdjęcie. Umożliwia również przejście do szczegółów oraz dodawanie gier do ulubionych.

Przykład użycia:

```jsx
<GameCard game={game} />
```
### GameSuggestionForm.jsx

Komponent zawierający formularz umożliwiający przesyłanie propozycji gier.

### FavoritesContext.jsx

Odpowiada za zarządzanie ulubionymi grami. Wykorzystuje Context API oraz useReducer. Zapisuje dane w localStorage.

### useGames.js

Własny hook odpowiedzialny za pobieranie listy gier z API, wyszukiwanie, filtrowanie, sortowanie wyników oraz obsługę ładowania, błędów i paginacji.

### useGameDetails.js

Własny hook wykorzystywany do pobierania szczegółowych informacji o wybranej grze.

### NotFound.jsx

Strona wyświetlana, gdy użytkownik wejdzie na adres, który nie pasuje do żadnej z dostępnych tras. Informuje o tym, że strona nie istnieje.

## 9. Zarządzanie stanem aplikacji

W projekcie wykorzystałem następujące mechanizmy React:

- **useState** – przechowywanie lokalnego stanu komponentów, np. wartości wyszukiwania i wybranego sortowania.
- **useEffect** – wykonywanie żądań do API i reagowanie na zmiany parametrów.
- **Context API** – udostępnianie listy ulubionych gier różnym komponentom.
- **useReducer** – obsługa dodawania i usuwania ulubionych gier.
- **Własne hooki** – oddzielenie logiki pobierania danych od wyglądu komponentów.
- **localStorage** – zapisywanie ulubionych gier, aby nie znikały po odświeżeniu strony.
- **Paginacja** – pobieranie kolejnych stron wyników z API i dodawanie ich do aktualnej listy.
- **React.lazy i Suspense** – wykorzystanie mechanizmu Lazy Loading do opóźnionego ładowania podstron. Dzięki temu komponenty są pobierane dopiero wtedy, gdy są potrzebne, co może zmniejszyć początkowy rozmiar ładowanej aplikacji.

## 10. Zrzuty ekranu aplikacji

### Strona główna

<img width="1874" height="961" alt="image" src="https://github.com/user-attachments/assets/070c89fe-53b9-4ba6-ab22-bcc6de17b36d" />

### Wyszukiwarka gier

<img width="1873" height="958" alt="image" src="https://github.com/user-attachments/assets/9b354d5e-2bf1-47f5-8132-68c9ea0d07b6" />

## 11. Najtrudniejsze elementy projektu

Najwięcej trudności sprawiło mi zarządzanie ulubionymi grami. Chciałem, aby lista była dostępna na różnych podstronach i nie znikała po odświeżeniu strony. Rozwiązałem to za pomocą Context API, useReducer oraz localStorage.

Trudne również było filtrowanie i sortowanie gier według różnych parametrów. Musiałem odpowiednio przekazywać wartości wyszukiwania, gatunku, tagu i wybranego sposobu sortowania do własnego hooka, aby pobierał z API odpowiednie wyniki.

## 12. Znane ograniczenia

- Do pobierania danych z RAWG API potrzebny jest klucz API.
- Formularz propozycji gier korzysta z testowego JSONPlaceholder, dlatego dane nie są trwale zapisywane.
- Działanie aplikacji zależy od dostępności zewnętrznego API i połączenia z internetem.

## 13. Możliwości rozwoju

W przyszłości chciałbym rozbudować aplikację o:

- system logowania i kont użytkowników,
- prawdziwy backend i bazę danych,
- możliwość oznaczania gier jako ukończone lub będące w trakcie przechodzenia,
- dokładniejsze filtrowanie
