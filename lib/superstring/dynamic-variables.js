var { faker } = require('@faker-js/faker/locale/en'),
    uuid = require('uuid'),

    // locale list generated from: https://github.com/chromium/chromium/blob/master/ui/base/l10n/l10n_util.cc
    LOCALES = ['af', 'am', 'an', 'ar', 'ast', 'az', 'be', 'bg', 'bh', 'bn', 'br', 'bs', 'ca', 'ceb', 'ckb', 'co', 'cs',
        'cy', 'da', 'de', 'el', 'en', 'eo', 'es', 'et', 'eu', 'fa', 'fi', 'fil', 'fo', 'fr', 'fy', 'ga', 'gd', 'gl',
        'gn', 'gu', 'ha', 'haw', 'he', 'hi', 'hmn', 'hr', 'ht', 'hu', 'hy', 'ia', 'id', 'ig', 'is', 'it', 'ja', 'jv',
        'ka', 'kk', 'km', 'kn', 'ko', 'ku', 'ky', 'la', 'lb', 'ln', 'lo', 'lt', 'lv', 'mg', 'mi', 'mk', 'ml', 'mn',
        'mo', 'mr', 'ms', 'mt', 'my', 'nb', 'ne', 'nl', 'nn', 'no', 'ny', 'oc', 'om', 'or', 'pa', 'pl', 'ps', 'pt',
        'qu', 'rm', 'ro', 'ru', 'sd', 'sh', 'si', 'sk', 'sl', 'sm', 'sn', 'so', 'sq', 'sr', 'st', 'su', 'sv', 'sw',
        'ta', 'te', 'tg', 'th', 'ti', 'tk', 'to', 'tr', 'tt', 'tw', 'ug', 'uk', 'ur', 'uz', 'vi', 'wa', 'xh', 'yi',
        'yo', 'zh', 'zu'],

    // paths for directories
    DIRECTORY_PATHS = [
        '/Applications',
        '/bin',
        '/boot',
        '/boot/defaults',
        '/dev',
        '/etc',
        '/etc/defaults',
        '/etc/mail',
        '/etc/namedb',
        '/etc/periodic',
        '/etc/ppp',
        '/home',
        '/home/user',
        '/home/user/dir',
        '/lib',
        '/Library',
        '/lost+found',
        '/media',
        '/mnt',
        '/net',
        '/Network',
        '/opt',
        '/opt/bin',
        '/opt/include',
        '/opt/lib',
        '/opt/sbin',
        '/opt/share',
        '/private',
        '/private/tmp',
        '/private/var',
        '/proc',
        '/rescue',
        '/root',
        '/sbin',
        '/selinux',
        '/srv',
        '/sys',
        '/System',
        '/tmp',
        '/Users',
        '/usr',
        '/usr/X11R6',
        '/usr/bin',
        '/usr/include',
        '/usr/lib',
        '/usr/libdata',
        '/usr/libexec',
        '/usr/local/bin',
        '/usr/local/src',
        '/usr/obj',
        '/usr/ports',
        '/usr/sbin',
        '/usr/share',
        '/usr/src',
        '/var',
        '/var/log',
        '/var/mail',
        '/var/spool',
        '/var/tmp',
        '/var/yp'
    ],

    // company suffixes of the faker 5 English locale, which faker 10 no longer provides
    COMPANY_SUFFIXES = ['Inc', 'and Sons', 'LLC', 'Group'],

    /**
     * Returns a random 640x480 image URL, the size faker 5 used for category images.
     * Category image services used by faker (placeimg.com, loremflickr.com) are no longer
     * reliable, so every category returns a random photo from picsum.photos.
     *
     * @private
     * @returns {String}
     */
    categoryImageUrl = function () {
        return faker.image.urlPicsumPhotos({ width: 640, height: 480, grayscale: false, blur: 0 });
    },

    // generators for $random* variables
    dynamicGenerators = {
        $guid: {
            description: 'A v4 style guid',
            generator: function () {
                return uuid.v4();
            }
        },

        $timestamp: {
            description: 'The current timestamp',
            generator: function () {
                return Math.round(Date.now() / 1000);
            }
        },

        $isoTimestamp: {
            description: 'The current ISO timestamp at zero UTC',
            generator: function () {
                return new Date().toISOString();
            }
        },

        $randomInt: {
            description: 'A random integer between 0 and 1000',
            generator: function () {
                return ~~(Math.random() * (1000 + 1));
            }
        },

        // faker.phone.phoneNumber returns phone number with or without
        // extension randomly. this only returns a phone number without extension.
        $randomPhoneNumber: {
            description: 'A random 10-digit phone number',
            generator: function () {
                return faker.helpers.replaceSymbols('###-###-####');
            }
        },

        // faker.phone.phoneNumber returns phone number with or without
        // extension randomly. this only returns a phone number with extension.
        $randomPhoneNumberExt: {
            description: 'A random phone number with extension (12 digits)',
            generator: function () {
                return faker.number.int({ min: 1, max: 99 }) + '-' + faker.helpers.replaceSymbols('###-###-####');
            }
        },

        // faker's random.locale only returns 'en'. this returns from a list of
        // random locales
        $randomLocale: {
            description: 'A random two-letter language code (ISO 639-1)',
            generator: function () {
                return faker.helpers.arrayElement(LOCALES);
            }
        },

        // fakers' random.words returns random number of words between 1, 3.
        // this returns number of words between 2, 5.
        $randomWords: {
            description: 'Some random words',
            generator: function () {
                var words = [],
                    count = faker.number.int({ min: 2, max: 5 }),
                    i;

                for (i = 0; i < count; i++) {
                    words.push(faker.word.sample());
                }

                return words.join(' ');
            }
        },

        // faker's system.filePath retuns nothing. this returns a path for a file.
        $randomFilePath: {
            description: 'A random file path',
            generator: function () {
                return dynamicGenerators.$randomDirectoryPath.generator() + '/' + faker.system.fileName();
            }
        },

        // faker's system.directoryPath retuns nothing. this returns a path for
        // a directory.
        $randomDirectoryPath: {
            description: 'A random directory path',
            generator: function () {
                return faker.helpers.arrayElement(DIRECTORY_PATHS);
            }
        },

        $randomCity: {
            description: 'A random city name',
            generator: function () {
                return faker.location.city();
            }
        },
        $randomStreetName: {
            description: 'A random street name',
            generator: function () {
                return faker.location.street();
            }
        },
        $randomStreetAddress: {
            description: 'A random street address (e.g. 1234 Main Street)',
            generator: function () {
                return faker.location.streetAddress();
            }
        },
        $randomCountry: {
            description: 'A random country',
            generator: function () {
                return faker.location.country();
            }
        },
        $randomCountryCode: {
            description: 'A random 2-letter country code (ISO 3166-1 alpha-2)',
            generator: function () {
                return faker.location.countryCode();
            }
        },
        $randomLatitude: {
            description: 'A random latitude coordinate',
            // faker 5 returned a string with 4 decimal places; keep that format
            generator: function () {
                return faker.location.latitude().toFixed(4);
            }
        },
        $randomLongitude: {
            description: 'A random longitude coordinate',
            // faker 5 returned a string with 4 decimal places; keep that format
            generator: function () {
                return faker.location.longitude().toFixed(4);
            }
        },

        $randomColor: {
            description: 'A random color',
            generator: function () {
                return faker.color.human();
            }
        },
        $randomDepartment: {
            description: 'A random commerce category (e.g. electronics, clothing)',
            generator: function () {
                return faker.commerce.department();
            }
        },
        $randomProductName: {
            description: 'A random product name (e.g. handmade concrete tuna)',
            generator: function () {
                return faker.commerce.productName();
            }
        },
        $randomProductAdjective: {
            description: 'A random product adjective (e.g. tasty, eco-friendly)',
            generator: function () {
                return faker.commerce.productAdjective();
            }
        },
        $randomProductMaterial: {
            description: 'A random product material (e.g. steel, plastic, leather)',
            generator: function () {
                return faker.commerce.productMaterial();
            }
        },
        $randomProduct: {
            description: 'A random product (e.g. shoes, table, chair)',
            generator: function () {
                return faker.commerce.product();
            }
        },

        $randomCompanyName: {
            description: 'A random company name',
            generator: function () {
                return faker.company.name();
            }
        },
        $randomCompanySuffix: {
            description: 'A random company suffix (e.g. Inc, LLC, Group)',
            generator: function () {
                return faker.helpers.arrayElement(COMPANY_SUFFIXES);
            }
        },
        $randomCatchPhrase: {
            description: 'A random catchphrase',
            generator: function () {
                return faker.company.catchPhrase();
            }
        },
        $randomBs: {
            description: 'A random phrase of business speak',
            generator: function () {
                return faker.company.buzzPhrase();
            }
        },
        $randomCatchPhraseAdjective: {
            description: 'A random catchphrase adjective',
            generator: function () {
                return faker.company.catchPhraseAdjective();
            }
        },
        $randomCatchPhraseDescriptor: {
            description: 'A random catchphrase descriptor',
            generator: function () {
                return faker.company.catchPhraseDescriptor();
            }
        },
        $randomCatchPhraseNoun: {
            description: 'Randomly generates a catchphrase noun',
            generator: function () {
                return faker.company.catchPhraseNoun();
            }
        },
        $randomBsAdjective: {
            description: 'A random business speak adjective',
            generator: function () {
                return faker.company.buzzAdjective();
            }
        },
        $randomBsBuzz: {
            description: 'A random business speak buzzword',
            generator: function () {
                return faker.company.buzzVerb();
            }
        },
        $randomBsNoun: {
            description: 'A random business speak noun',
            generator: function () {
                return faker.company.buzzNoun();
            }
        },

        $randomDatabaseColumn: {
            description: 'A random database column name (e.g. updatedAt, token, group)',
            generator: function () {
                return faker.database.column();
            }
        },
        $randomDatabaseType: {
            description: 'A random database type (e.g. tiny int, double, point)',
            generator: function () {
                return faker.database.type();
            }
        },
        $randomDatabaseCollation: {
            description: 'A random database collation (e.g. cp1250_bin)',
            generator: function () {
                return faker.database.collation();
            }
        },
        $randomDatabaseEngine: {
            description: 'A random database engine (e.g. Memory, Archive, InnoDB)',
            generator: function () {
                return faker.database.engine();
            }
        },

        $randomDatePast: {
            description: 'A random past datetime',
            generator: function () {
                return faker.date.past();
            }
        },
        $randomDateFuture: {
            description: 'A random future datetime',
            generator: function () {
                return faker.date.future();
            }
        },
        $randomDateRecent: {
            description: 'A random recent datetime',
            generator: function () {
                return faker.date.recent();
            }
        },
        $randomMonth: {
            description: 'A random month',
            generator: function () {
                return faker.date.month();
            }
        },
        $randomWeekday: {
            description: 'A random weekday',
            generator: function () {
                return faker.date.weekday();
            }
        },

        $randomBankAccount: {
            description: 'A random 8-digit bank account number',
            generator: function () {
                return faker.finance.accountNumber();
            }
        },
        $randomBankAccountName: {
            description: 'A random bank account name (e.g. savings account, checking account)',
            generator: function () {
                return faker.finance.accountName();
            }
        },
        $randomCreditCardMask: {
            description: 'A random masked credit card number',
            // faker 5 mask() returned 4 digits without parentheses or ellipsis; keep that format
            generator: function () {
                return faker.string.numeric(4);
            }
        },
        $randomPrice: {
            description: 'A random price between 0.00 and 1000.00',
            generator: function () {
                return faker.finance.amount();
            }
        },
        $randomTransactionType: {
            description: 'A random transaction type (e.g. invoice, payment, deposit)',
            generator: function () {
                return faker.finance.transactionType();
            }
        },
        $randomCurrencyCode: {
            description: 'A random 3-letter currency code (ISO-4217)',
            generator: function () {
                return faker.finance.currencyCode();
            }
        },
        $randomCurrencyName: {
            description: 'A random currency name',
            generator: function () {
                return faker.finance.currencyName();
            }
        },
        $randomCurrencySymbol: {
            description: 'A random currency symbol',
            generator: function () {
                return faker.finance.currencySymbol();
            }
        },
        $randomBitcoin: {
            description: 'A random bitcoin address',
            generator: function () {
                return faker.finance.bitcoinAddress();
            }
        },
        $randomBankAccountIban: {
            description: 'A random 15-31 character IBAN (International Bank Account Number)',
            generator: function () {
                return faker.finance.iban();
            }
        },
        $randomBankAccountBic: {
            description: 'A random BIC (Bank Identifier Code)',
            generator: function () {
                return faker.finance.bic();
            }
        },

        $randomAbbreviation: {
            description: 'A random abbreviation',
            generator: function () {
                return faker.hacker.abbreviation();
            }
        },
        $randomAdjective: {
            description: 'A random adjective',
            generator: function () {
                return faker.hacker.adjective();
            }
        },
        $randomNoun: {
            description: 'A random noun',
            generator: function () {
                return faker.hacker.noun();
            }
        },
        $randomVerb: {
            description: 'A random verb',
            generator: function () {
                return faker.hacker.verb();
            }
        },
        $randomIngverb: {
            description: 'A random verb ending in “-ing”',
            generator: function () {
                return faker.hacker.ingverb();
            }
        },
        $randomPhrase: {
            description: 'A random phrase',
            generator: function () {
                return faker.hacker.phrase();
            }
        },

        $randomAvatarImage: {
            description: 'A random avatar image',
            generator: () => {
                // ref: https://github.com/faker-js/faker/blob/v8.4.1/src/modules/image/index.ts#L61
                return faker.helpers.arrayElement([
                    // eslint-disable-next-line @stylistic/js/max-len
                    `https://cloudflare-ipfs.com/ipfs/Qmd3W5DuhgHirLHGVixi6V76LhCkZUz6pnFt5AJBiyvHye/avatar/${faker.number.int(1249)}.jpg`,
                    `https://avatars.githubusercontent.com/u/${faker.number.int(100000000)}`
                ]);
            }
        },
        $randomImageUrl: {
            description: 'A URL for a random image',
            generator: function () {
                return faker.image.url();
            }
        },
        $randomAbstractImage: {
            description: 'A URL for a random abstract image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomAnimalsImage: {
            description: 'A URL for a random animal image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomBusinessImage: {
            description: 'A URL for a random stock business image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomCatsImage: {
            description: 'A URL for a random cat image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomCityImage: {
            description: 'A URL for a random city image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomFoodImage: {
            description: 'A URL for a random food image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomNightlifeImage: {
            description: 'A URL for a random nightlife image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomFashionImage: {
            description: 'A URL for a random fashion image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomPeopleImage: {
            description: 'A URL for a random image of a person',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomNatureImage: {
            description: 'A URL for a random nature image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomSportsImage: {
            description: 'A URL for a random sports image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomTransportImage: {
            description: 'A URL for a random transportation image',
            generator: function () {
                return categoryImageUrl();
            }
        },
        $randomImageDataUri: {
            description: 'A random image data URI',
            generator: function () {
                return faker.image.dataUri();
            }
        },

        $randomEmail: {
            description: 'A random email address',
            generator: function () {
                return faker.internet.email();
            }
        },
        $randomExampleEmail: {
            description: 'A random email address from an “example” domain (e.g. ben@example.com)',
            generator: function () {
                return faker.internet.exampleEmail();
            }
        },
        $randomUserName: {
            description: 'A random username',
            generator: function () {
                return faker.internet.username();
            }
        },
        $randomProtocol: {
            description: 'A random internet protocol',
            generator: function () {
                return faker.internet.protocol();
            }
        },
        $randomUrl: {
            description: 'A random URL',
            generator: function () {
                return faker.internet.url();
            }
        },
        $randomDomainName: {
            description: 'A random domain name (e.g. gracie.biz, trevor.info)',
            generator: function () {
                return faker.internet.domainName();
            }
        },
        $randomDomainSuffix: {
            description: 'A random domain suffix (e.g. .com, .net, .org)',
            generator: function () {
                return faker.internet.domainSuffix();
            }
        },
        $randomDomainWord: {
            description: 'A random unqualified domain name (a name with no dots)',
            generator: function () {
                return faker.internet.domainWord();
            }
        },
        $randomIP: {
            description: 'A random IPv4 address',
            // faker 5 ip() returned IPv4 only; ipv4() keeps that
            generator: function () {
                return faker.internet.ipv4();
            }
        },
        $randomIPV6: {
            description: 'A random IPv6 address',
            generator: function () {
                return faker.internet.ipv6();
            }
        },
        $randomUserAgent: {
            description: 'A random user agent',
            generator: function () {
                return faker.internet.userAgent();
            }
        },
        $randomHexColor: {
            description: 'A random hex value',
            generator: function () {
                return faker.color.rgb();
            }
        },
        $randomMACAddress: {
            description: 'A random MAC address',
            generator: function () {
                return faker.internet.mac();
            }
        },
        $randomPassword: {
            description: 'A random 15-character alpha-numeric password',
            generator: function () {
                return faker.internet.password();
            }
        },

        $randomLoremWord: {
            description: 'A random word of lorem ipsum text',
            generator: function () {
                return faker.lorem.word();
            }
        },
        $randomLoremWords: {
            description: 'Some random words of lorem ipsum text',
            generator: function () {
                return faker.lorem.words();
            }
        },
        $randomLoremSentence: {
            description: 'A random sentence of lorem ipsum text',
            generator: function () {
                return faker.lorem.sentence();
            }
        },
        $randomLoremSlug: {
            description: 'A random lorem ipsum URL slug',
            generator: function () {
                return faker.lorem.slug();
            }
        },
        $randomLoremSentences: {
            description: 'A random 2-6 sentences of lorem ipsum text',
            generator: function () {
                return faker.lorem.sentences();
            }
        },
        $randomLoremParagraph: {
            description: 'A random paragraph of lorem ipsum text',
            generator: function () {
                return faker.lorem.paragraph();
            }
        },
        $randomLoremParagraphs: {
            description: '3 random paragraphs of lorem ipsum text',
            generator: function () {
                return faker.lorem.paragraphs();
            }
        },
        $randomLoremText: {
            description: 'A random amount of lorem ipsum text',
            generator: function () {
                return faker.lorem.text();
            }
        },
        $randomLoremLines: {
            description: '1-5 random lines of lorem ipsum',
            generator: function () {
                return faker.lorem.lines();
            }
        },

        $randomFirstName: {
            description: 'A random first name',
            generator: function () {
                return faker.person.firstName();
            }
        },
        $randomLastName: {
            description: 'A random last name',
            generator: function () {
                return faker.person.lastName();
            }
        },
        $randomFullName: {
            description: 'A random first and last name',
            generator: function () {
                return faker.person.fullName();
            }
        },
        $randomJobTitle: {
            description: 'A random job title (e.g. senior software developer)',
            generator: function () {
                return faker.person.jobTitle();
            }
        },
        $randomNamePrefix: {
            description: 'A random name prefix (e.g. Mr., Mrs., Dr.)',
            generator: function () {
                return faker.person.prefix();
            }
        },
        $randomNameSuffix: {
            description: 'A random name suffix (e.g. Jr., MD, PhD)',
            generator: function () {
                return faker.person.suffix();
            }
        },
        $randomJobDescriptor: {
            description: 'A random job descriptor (e.g., senior, chief, corporate, etc.)',
            generator: function () {
                return faker.person.jobDescriptor();
            }
        },
        $randomJobArea: {
            description: 'A random job area (e.g. branding, functionality, usability)',
            generator: function () {
                return faker.person.jobArea();
            }
        },
        $randomJobType: {
            description: 'A random job type (e.g. supervisor, manager, coordinator, etc.)',
            generator: function () {
                return faker.person.jobType();
            }
        },

        $randomUUID: {
            description: 'A random 36-character UUID',
            generator: function () {
                return faker.string.uuid();
            }
        },
        $randomBoolean: {
            description: 'A random boolean value (true/false)',
            generator: function () {
                return faker.datatype.boolean();
            }
        },
        $randomWord: {
            description: 'A random word',
            generator: function () {
                return faker.word.sample();
            }
        },
        $randomAlphaNumeric: {
            description: 'A random alpha-numeric character',
            generator: function () {
                return faker.string.alphanumeric({ length: 1, casing: 'lower' });
            }
        },

        $randomFileName: {
            description: 'A random file name (includes uncommon extensions)',
            generator: function () {
                return faker.system.fileName();
            }
        },
        $randomCommonFileName: {
            description: 'A random file name',
            generator: function () {
                return faker.system.commonFileName();
            }
        },
        $randomMimeType: {
            description: 'A random MIME type',
            generator: function () {
                return faker.system.mimeType();
            }
        },
        $randomCommonFileType: {
            description: 'A random, common file type (e.g., video, text, image, etc.)',
            generator: function () {
                return faker.system.commonFileType();
            }
        },
        $randomCommonFileExt: {
            description: 'A random, common file extension (.doc, .jpg, etc.)',
            generator: function () {
                return faker.system.commonFileExt();
            }
        },
        $randomFileType: {
            description: 'A random file type (includes uncommon file types)',
            generator: function () {
                return faker.system.fileType();
            }
        },
        $randomFileExt: {
            description: 'A random file extension (includes uncommon extensions)',
            generator: function () {
                return faker.system.fileExt();
            }
        },
        $randomSemver: {
            description: 'A random semantic version number',
            generator: function () {
                return faker.system.semver();
            }
        }
    };

module.exports = dynamicGenerators;
