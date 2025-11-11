// Hockey IQ Challenge - Question Database
// Each question has: question, answers (4 options), correct (index), category, difficulty, explanation

const QUESTIONS = [
    // NHL Questions - Rookie
    {
        question: "Which team has won the most Stanley Cup championships?",
        answers: ["Montreal Canadiens", "Toronto Maple Leafs", "Detroit Red Wings", "Boston Bruins"],
        correct: 0,
        category: "nhl",
        difficulty: "rookie",
        explanation: "The Montreal Canadiens have won 24 Stanley Cups, the most in NHL history."
    },
    {
        question: "How many players from each team are on the ice during regular play?",
        answers: ["5", "6", "7", "4"],
        correct: 1,
        category: "nhl",
        difficulty: "rookie",
        explanation: "Each team has 6 players on the ice: 3 forwards, 2 defensemen, and 1 goaltender."
    },
    {
        question: "What is a hat trick in hockey?",
        answers: ["3 assists in one game", "3 goals in one game", "3 penalties in one game", "3 saves in a row"],
        correct: 1,
        category: "nhl",
        difficulty: "rookie",
        explanation: "A hat trick is when a player scores three goals in a single game."
    },
    {
        question: "Which trophy is awarded to the NHL's top goal scorer?",
        answers: ["Hart Trophy", "Rocket Richard Trophy", "Art Ross Trophy", "Vezina Trophy"],
        correct: 1,
        category: "nhl",
        difficulty: "rookie",
        explanation: "The Rocket Richard Trophy is awarded annually to the leading goal scorer in the NHL."
    },
    {
        question: "How many periods are in a regulation NHL game?",
        answers: ["2", "3", "4", "5"],
        correct: 1,
        category: "nhl",
        difficulty: "rookie",
        explanation: "A regulation NHL game consists of three 20-minute periods."
    },

    // NHL Questions - Pro
    {
        question: "Who holds the NHL record for most career goals?",
        answers: ["Gordie Howe", "Wayne Gretzky", "Mario Lemieux", "Jaromir Jagr"],
        correct: 1,
        category: "nhl",
        difficulty: "pro",
        explanation: "Wayne Gretzky scored 894 goals in his NHL career, the all-time record."
    },
    {
        question: "Which team won the Stanley Cup in 2023?",
        answers: ["Colorado Avalanche", "Tampa Bay Lightning", "Vegas Golden Knights", "Florida Panthers"],
        correct: 2,
        category: "nhl",
        difficulty: "pro",
        explanation: "The Vegas Golden Knights won their first Stanley Cup in 2023, defeating the Florida Panthers."
    },
    {
        question: "What year was the NHL founded?",
        answers: ["1917", "1920", "1910", "1925"],
        correct: 0,
        category: "nhl",
        difficulty: "pro",
        explanation: "The National Hockey League was founded on November 26, 1917."
    },
    {
        question: "Which goalie has the most career wins in NHL history?",
        answers: ["Patrick Roy", "Martin Brodeur", "Marc-Andre Fleury", "Roberto Luongo"],
        correct: 1,
        category: "nhl",
        difficulty: "pro",
        explanation: "Martin Brodeur holds the record with 691 career wins."
    },
    {
        question: "What is the maximum length of a hockey stick according to NHL rules?",
        answers: ["60 inches", "63 inches", "65 inches", "68 inches"],
        correct: 1,
        category: "nhl",
        difficulty: "pro",
        explanation: "NHL rules state that hockey sticks cannot exceed 63 inches in length."
    },

    // NHL Questions - Legend
    {
        question: "Who scored the famous 'Golden Goal' to win Olympic gold for Canada in 2010?",
        answers: ["Sidney Crosby", "Jonathan Toews", "Ryan Getzlaf", "Corey Perry"],
        correct: 0,
        category: "nhl",
        difficulty: "legend",
        explanation: "Sidney Crosby scored in overtime against the USA to give Canada the gold medal at the 2010 Vancouver Olympics."
    },
    {
        question: "Which player has won the most Hart Trophies (MVP)?",
        answers: ["Wayne Gretzky", "Gordie Howe", "Mario Lemieux", "Bobby Orr"],
        correct: 0,
        category: "nhl",
        difficulty: "legend",
        explanation: "Wayne Gretzky won the Hart Trophy 9 times during his career."
    },
    {
        question: "What was the 'Miracle on Ice' game's final score?",
        answers: ["USA 4, USSR 3", "USA 5, USSR 4", "USA 3, USSR 2", "USA 6, USSR 5"],
        correct: 0,
        category: "history",
        difficulty: "legend",
        explanation: "The USA defeated the Soviet Union 4-3 in the 1980 Winter Olympics semi-final."
    },
    {
        question: "Which defenseman scored 48 goals in the 1974-75 season?",
        answers: ["Denis Potvin", "Bobby Orr", "Paul Coffey", "Larry Robinson"],
        correct: 1,
        category: "stats",
        difficulty: "legend",
        explanation: "Bobby Orr scored 46 goals in 1974-75, the most ever by a defenseman in a single season (note: the record is 48 by Paul Coffey in 1985-86)."
    },
    {
        question: "How many points did Wayne Gretzky score in the 1985-86 season?",
        answers: ["200", "212", "215", "225"],
        correct: 2,
        category: "stats",
        difficulty: "legend",
        explanation: "Gretzky scored 215 points (52 goals, 163 assists) in the 1985-86 season."
    },

    // KHL Questions
    {
        question: "What does KHL stand for?",
        answers: ["Kontinental Hockey League", "Kontinental Hockey Liga", "Kazakhstan Hockey League", "Konservative Hockey League"],
        correct: 0,
        category: "khl",
        difficulty: "rookie",
        explanation: "KHL stands for Kontinental Hockey League, the premier ice hockey league in Russia and Eurasia."
    },
    {
        question: "What year was the KHL founded?",
        answers: ["2005", "2006", "2007", "2008"],
        correct: 3,
        category: "khl",
        difficulty: "pro",
        explanation: "The Kontinental Hockey League was founded in 2008."
    },
    {
        question: "Which trophy is awarded to the KHL champion?",
        answers: ["Gagarin Cup", "Lenin Cup", "Putin Trophy", "Tarasov Cup"],
        correct: 0,
        category: "khl",
        difficulty: "pro",
        explanation: "The Gagarin Cup is awarded to the playoff champion of the KHL, named after Soviet cosmonaut Yuri Gagarin."
    },
    {
        question: "Which team has won the most Gagarin Cups?",
        answers: ["CSKA Moscow", "SKA Saint Petersburg", "Metallurg Magnitogorsk", "Ak Bars Kazan"],
        correct: 1,
        category: "khl",
        difficulty: "legend",
        explanation: "SKA Saint Petersburg has won the Gagarin Cup three times (2015, 2017, 2022)."
    },
    {
        question: "Which NHL legend became the KHL's first head of hockey operations?",
        answers: ["Vyacheslav Fetisov", "Igor Larionov", "Pavel Bure", "Alexander Mogilny"],
        correct: 0,
        category: "khl",
        difficulty: "legend",
        explanation: "Vyacheslav Fetisov, a Hall of Fame defenseman, became the KHL's first chairman."
    },

    // SHL Questions
    {
        question: "What does SHL stand for?",
        answers: ["Swedish Hockey League", "Svenska Hockey Ligan", "Swedish High League", "Scandinavian Hockey League"],
        correct: 0,
        category: "shl",
        difficulty: "rookie",
        explanation: "SHL stands for Svenska Hockey Ligan (Swedish Hockey League)."
    },
    {
        question: "Which SHL team has won the most championships?",
        answers: ["Djurgårdens IF", "Brynäs IF", "Färjestad BK", "HV71"],
        correct: 2,
        category: "shl",
        difficulty: "pro",
        explanation: "Färjestad BK has won the most Swedish championships with 10 titles."
    },
    {
        question: "What is the name of the SHL championship trophy?",
        answers: ["Le Mat Trophy", "Swedish Cup", "Elitserien Trophy", "Viking Cup"],
        correct: 0,
        category: "shl",
        difficulty: "pro",
        explanation: "The Le Mat Trophy is awarded to the SHL playoff champion."
    },
    {
        question: "Which Swedish team did Peter Forsberg play for before joining the NHL?",
        answers: ["Färjestad BK", "MODO Hockey", "Djurgårdens IF", "Leksands IF"],
        correct: 1,
        category: "shl",
        difficulty: "legend",
        explanation: "Peter Forsberg played for MODO Hockey before his NHL career."
    },
    {
        question: "How many teams currently compete in the SHL?",
        answers: ["12", "14", "16", "18"],
        correct: 1,
        category: "shl",
        difficulty: "pro",
        explanation: "The SHL consists of 14 teams."
    },

    // Liiga Questions (Finland)
    {
        question: "What is Finland's top professional hockey league called?",
        answers: ["SM-liiga", "Liiga", "Finnish Elite League", "Suomi Hockey"],
        correct: 1,
        category: "liiga",
        difficulty: "rookie",
        explanation: "Finland's top professional league is called Liiga (previously known as SM-liiga)."
    },
    {
        question: "Which Finnish team has won the most championships?",
        answers: ["HIFK", "Tappara", "TPS", "Kärpät"],
        correct: 1,
        category: "liiga",
        difficulty: "pro",
        explanation: "Tappara has won 20 Finnish championships, the most in league history."
    },
    {
        question: "What is the name of the Finnish championship trophy?",
        answers: ["Kanada-malja", "Liiga Cup", "Finnish Trophy", "Aarne Honkavaara Trophy"],
        correct: 0,
        category: "liiga",
        difficulty: "legend",
        explanation: "The Kanada-malja (Canada Cup) is awarded to the Liiga champion."
    },
    {
        question: "Which city is home to the team Kärpät?",
        answers: ["Helsinki", "Tampere", "Oulu", "Turku"],
        correct: 2,
        category: "liiga",
        difficulty: "pro",
        explanation: "Oulun Kärpät is based in Oulu, Finland."
    },

    // NLA/Swiss League Questions
    {
        question: "What does NLA stand for in Swiss hockey?",
        answers: ["National League A", "National Liga Alpha", "New League Association", "Nordic League Alliance"],
        correct: 0,
        category: "nla",
        difficulty: "rookie",
        explanation: "NLA stood for National League A, now simply called the National League."
    },
    {
        question: "Which Swiss team has won the most championships?",
        answers: ["SC Bern", "HC Davos", "ZSC Lions", "EV Zug"],
        correct: 1,
        category: "nla",
        difficulty: "pro",
        explanation: "HC Davos has won 31 Swiss championships, the most in league history."
    },
    {
        question: "What is the famous annual international tournament held in Switzerland?",
        answers: ["Swiss Cup", "Spengler Cup", "Alpine Trophy", "Geneva Tournament"],
        correct: 1,
        category: "nla",
        difficulty: "pro",
        explanation: "The Spengler Cup is an annual invitational ice hockey tournament held in Davos, Switzerland."
    },

    // General Hockey History
    {
        question: "In what year were the first organized indoor hockey games played?",
        answers: ["1875", "1885", "1895", "1905"],
        correct: 0,
        category: "history",
        difficulty: "pro",
        explanation: "The first organized indoor ice hockey game was played in Montreal in 1875."
    },
    {
        question: "Which country has won the most Olympic gold medals in men's ice hockey?",
        answers: ["Russia/Soviet Union", "Canada", "United States", "Sweden"],
        correct: 0,
        category: "history",
        difficulty: "pro",
        explanation: "Russia/Soviet Union has won 8 Olympic gold medals in men's ice hockey."
    },
    {
        question: "Who was known as 'The Great One'?",
        answers: ["Mario Lemieux", "Bobby Orr", "Wayne Gretzky", "Gordie Howe"],
        correct: 2,
        category: "history",
        difficulty: "rookie",
        explanation: "Wayne Gretzky was nicknamed 'The Great One' and is considered the greatest hockey player of all time."
    },
    {
        question: "What year did women's ice hockey debut at the Olympics?",
        answers: ["1992", "1994", "1996", "1998"],
        correct: 3,
        category: "history",
        difficulty: "pro",
        explanation: "Women's ice hockey became an Olympic sport at the 1998 Nagano Winter Olympics."
    },
    {
        question: "Which goalie was the first to regularly wear a mask in NHL games?",
        answers: ["Jacques Plante", "Terry Sawchuk", "Glenn Hall", "Gump Worsley"],
        correct: 0,
        category: "history",
        difficulty: "pro",
        explanation: "Jacques Plante was the first goalie to regularly wear a protective mask, starting in 1959."
    },
    {
        question: "What was the original name of the Stanley Cup?",
        answers: ["Dominion Hockey Challenge Cup", "Canadian Hockey Trophy", "Imperial Cup", "National Championship Cup"],
        correct: 0,
        category: "history",
        difficulty: "legend",
        explanation: "The Stanley Cup was originally called the Dominion Hockey Challenge Cup when it was donated in 1892."
    },

    // Player Stats & Records
    {
        question: "Who holds the record for most points in a single NHL season?",
        answers: ["Wayne Gretzky", "Mario Lemieux", "Phil Esposito", "Steve Yzerman"],
        correct: 0,
        category: "stats",
        difficulty: "pro",
        explanation: "Wayne Gretzky scored 215 points in the 1985-86 season, an NHL record."
    },
    {
        question: "What is the fastest goal scored from the start of an NHL game?",
        answers: ["3 seconds", "5 seconds", "7 seconds", "10 seconds"],
        correct: 1,
        category: "stats",
        difficulty: "legend",
        explanation: "The fastest goal from the start of a game is 5 seconds, achieved by multiple players."
    },
    {
        question: "Who was the first player to score 50 goals in 50 games?",
        answers: ["Gordie Howe", "Maurice Richard", "Bobby Hull", "Phil Esposito"],
        correct: 1,
        category: "stats",
        difficulty: "pro",
        explanation: "Maurice 'Rocket' Richard was the first to score 50 goals in 50 games in the 1944-45 season."
    },
    {
        question: "Which player has the most career assists in NHL history?",
        answers: ["Wayne Gretzky", "Ron Francis", "Mark Messier", "Ray Bourque"],
        correct: 0,
        category: "stats",
        difficulty: "pro",
        explanation: "Wayne Gretzky holds the record with 1,963 career assists."
    },
    {
        question: "What is the record for most saves in a single NHL game?",
        answers: ["70", "82", "92", "102"],
        correct: 1,
        category: "stats",
        difficulty: "legend",
        explanation: "Sam LoPresti made 82 saves for the Chicago Blackhawks in a game against the Boston Bruins in 1941."
    },
    {
        question: "Who is the youngest player to score in an NHL game?",
        answers: ["Wayne Gretzky", "Connor McDavid", "Sidney Crosby", "Bep Guidolin"],
        correct: 3,
        category: "stats",
        difficulty: "legend",
        explanation: "Bep Guidolin scored at 16 years and 11 days old in 1942, making him the youngest goal scorer in NHL history."
    },

    // More NHL Questions
    {
        question: "Which team has the longest Stanley Cup drought among current NHL teams?",
        answers: ["Toronto Maple Leafs", "Buffalo Sabres", "Vancouver Canucks", "Arizona Coyotes"],
        correct: 0,
        category: "nhl",
        difficulty: "pro",
        explanation: "The Toronto Maple Leafs haven't won the Stanley Cup since 1967, the longest current drought."
    },
    {
        question: "What is the name of the trophy awarded to the NHL's best defenseman?",
        answers: ["Norris Trophy", "Calder Trophy", "Selke Trophy", "Conn Smythe Trophy"],
        correct: 0,
        category: "nhl",
        difficulty: "rookie",
        explanation: "The James Norris Memorial Trophy is awarded annually to the NHL's top defenseman."
    },
    {
        question: "Which team was the last to join the NHL (as of 2024)?",
        answers: ["Vegas Golden Knights", "Seattle Kraken", "Nashville Predators", "Columbus Blue Jackets"],
        correct: 1,
        category: "nhl",
        difficulty: "pro",
        explanation: "The Seattle Kraken joined the NHL for the 2021-22 season."
    },
    {
        question: "What is icing in hockey?",
        answers: ["Shooting the puck from behind center over the goal line", "Freezing the puck against the boards", "A type of penalty", "Scoring on a breakaway"],
        correct: 0,
        category: "nhl",
        difficulty: "rookie",
        explanation: "Icing occurs when a player shoots the puck from their side of center ice across the opposing goal line without it being touched."
    },
    {
        question: "Which NHL arena is known as 'The Madhouse on Madison'?",
        answers: ["Madison Square Garden", "United Center", "Scotiabank Arena", "Bell Centre"],
        correct: 1,
        category: "nhl",
        difficulty: "legend",
        explanation: "The United Center in Chicago was nicknamed 'The Madhouse on Madison' (though it's actually on Madison Street)."
    },

    // Additional Mixed Questions
    {
        question: "What is a power play?",
        answers: ["A particularly strong shot", "Playing with more players due to opponent's penalty", "A scoring streak", "Overtime play"],
        correct: 1,
        category: "nhl",
        difficulty: "rookie",
        explanation: "A power play occurs when one team has more players on the ice due to the opponent receiving a penalty."
    },
    {
        question: "Which country hosted the 2014 Winter Olympics where Canada won gold in hockey?",
        answers: ["Russia", "Canada", "Norway", "South Korea"],
        correct: 0,
        category: "history",
        difficulty: "pro",
        explanation: "The 2014 Winter Olympics were held in Sochi, Russia, where both Canadian men's and women's teams won gold."
    },
    {
        question: "What is the neutral zone in hockey?",
        answers: ["The area between blue lines", "Behind the goal", "The penalty box", "The bench area"],
        correct: 0,
        category: "nhl",
        difficulty: "rookie",
        explanation: "The neutral zone is the area between the two blue lines in the middle of the rink."
    },
    {
        question: "Who was the first European-trained player inducted into the Hockey Hall of Fame?",
        answers: ["Borje Salming", "Peter Stastny", "Vladislav Tretiak", "Jari Kurri"],
        correct: 2,
        category: "history",
        difficulty: "legend",
        explanation: "Soviet goaltender Vladislav Tretiak was inducted in 1989, the first European-trained player in the Hall."
    },
    {
        question: "What is the 'five-hole' in hockey?",
        answers: ["Between the goalie's legs", "Top corner of the net", "Between the defensemen", "The fifth goal in a game"],
        correct: 0,
        category: "nhl",
        difficulty: "pro",
        explanation: "The five-hole is the space between a goaltender's leg pads."
    },
    {
        question: "Which player is known as 'Super Mario'?",
        answers: ["Mario Lemieux", "Mario Tremblay", "Mario Gosselin", "Mario Marois"],
        correct: 0,
        category: "history",
        difficulty: "rookie",
        explanation: "Mario Lemieux earned the nickname 'Super Mario' and is considered one of the greatest players ever."
    },
    {
        question: "What year did the NHL expand from the 'Original Six' teams?",
        answers: ["1965", "1967", "1969", "1970"],
        correct: 1,
        category: "history",
        difficulty: "legend",
        explanation: "The NHL doubled in size from 6 to 12 teams in the 1967-68 season."
    },
    {
        question: "Which goalie has the most career shutouts?",
        answers: ["Martin Brodeur", "Patrick Roy", "Terry Sawchuk", "Marc-Andre Fleury"],
        correct: 0,
        category: "stats",
        difficulty: "pro",
        explanation: "Martin Brodeur recorded 125 shutouts during his NHL career."
    }
];

// Utility function to get questions by filters
function getQuestions(filters = {}) {
    let filtered = [...QUESTIONS];

    if (filters.category && filters.category !== 'all') {
        filtered = filtered.filter(q => q.category === filters.category);
    }

    if (filters.difficulty && filters.difficulty !== 'all') {
        filtered = filtered.filter(q => q.difficulty === filters.difficulty);
    }

    return filtered;
}

// Get random questions for a quiz
function getRandomQuestions(count = 10, filters = {}) {
    const available = getQuestions(filters);

    if (available.length === 0) {
        return [];
    }

    // Shuffle and return requested number
    const shuffled = [...available].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, available.length));
}
