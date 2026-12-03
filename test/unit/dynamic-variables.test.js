var _ = require('lodash'),
    dynamicVariables = require('../../lib/superstring/dynamic-variables'),
    expect = require('chai').expect;

describe('Dynamic variable', function () {
    it('should have all attributes', function () {
        expect(dynamicVariables).to.be.an('object');
        _.forOwn(dynamicVariables, function (dynamicVariable) {
            expect(dynamicVariable).to.be.an('object');
            expect(dynamicVariable.description).to.be.a('string');
            expect(dynamicVariable.generator).to.be.a('function');
        });
    });

    describe('generator', function () {
        it('should return random data', function () {
            _.forOwn(dynamicVariables, function (variable) {
                expect(variable.generator()).to.not.be.undefined;
            });
        });

        it('should start with $', function () {
            _.forOwn(dynamicVariables, function (variable, name) {
                expect(name[0]).to.equal('$');
            });
        });

        it('$randomInt should return a random number', function () {
            expect(dynamicVariables.$randomInt.generator()).to.be.within(0, 1000);
        });

        it('$timeStamp should return a valid timestamp', function () {
            expect(dynamicVariables.$timestamp.generator()).to.be.a('number');
        });

        it('$isoTimestamp returns a timestamp in ISO format', function () {
            var isoTimestamp = dynamicVariables.$isoTimestamp.generator(),
                // eslint-disable-next-line security/detect-non-literal-regexp
                regex = new RegExp('^(-?(?:[1-9][0-9]*)?[0-9]{4})' + // match year
                    '-(1[0-2]|0[1-9])-(3[01]|0[1-9]|[12][0-9])' + // match month and day
                    'T(2[0-3]|[01][0-9]):([0-5][0-9]):([0-5][0-9])(\\.[0-9]+)?(Z)?$'); // match time

            expect(isoTimestamp).to.be.a('string');
            expect(isoTimestamp).to.match(regex);
        });

        it('$guid should return a valid uuid', function () {
            expect(dynamicVariables.$guid.generator())
                .to.match(/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i);
        });

        it('$randomPhoneNumber returns a random phone number without extension', function () {
            var phone1 = dynamicVariables.$randomPhoneNumber.generator(),
                phone2 = dynamicVariables.$randomPhoneNumber.generator();

            expect(phone1.length).to.equal(12);
            expect(phone2.length).to.equal(12);
            expect(phone1).to.not.equal(phone2);
        });

        it('$randomLocale returns a random locale', function () {
            var locale1 = dynamicVariables.$randomLocale.generator(),
                locale2 = dynamicVariables.$randomLocale.generator();

            expect(locale1.length).to.be.at.least(2).and.at.most(3);
            expect(locale2.length).to.be.at.least(2).and.at.most(3);
            expect(locale1).to.not.equal(locale2);
        });

        it('$randomPhoneNumberExt returns a random phone number with extension', function () {
            var phone1 = dynamicVariables.$randomPhoneNumberExt.generator(),
                phone2 = dynamicVariables.$randomPhoneNumberExt.generator();

            expect(phone1.length).to.be.at.least(14);
            expect(phone2.length).to.be.at.least(14);
            expect(phone1).to.not.equal(phone2);
        });

        it('$randomWords returns some random numbers', function () {
            var words = dynamicVariables.$randomWords.generator(),
                wordsArray = words.split(' ');

            expect(words).to.not.be.null;
            expect(wordsArray.length).to.be.at.least(2);
        });

        it('$randomFilePath returns a file path', function () {
            var filePath = dynamicVariables.$randomFilePath.generator();

            expect(filePath).to.not.be.undefined;
            expect(filePath).to.not.be.null;
        });

        it('$randomDirectoryPath returns a directory path', function () {
            var directoryPath = dynamicVariables.$randomDirectoryPath.generator();

            expect(directoryPath).to.not.be.undefined;
            expect(directoryPath).to.not.be.null;
        });

        it('$randomAvatarImage returns a random avatar image', function () {
            var avatarImage = dynamicVariables.$randomAvatarImage.generator();

            expect(avatarImage).to.be.a('string')
                .and.match(/^https:\/\/(avatars\.githubusercontent\.com|cloudflare-ipfs\.com)\/.+/);
        });

        it('should return a string or a Date for every variable', function () {
            _.forOwn(dynamicVariables, function (variable, name) {
                var value = variable.generator();

                expect(value, name).to.not.be.null;
                expect(String(value), name).to.not.equal('')
                    .and.not.match(/undefined|NaN|\[object /);
            });
        });

        describe('output format', function () {
            var formats = {
                $randomLatitude: /^-?\d{1,2}\.\d{4}$/,
                $randomLongitude: /^-?\d{1,3}\.\d{4}$/,
                $randomCreditCardMask: /^\d{4}$/,
                $randomBankAccount: /^\d{8}$/,
                $randomPrice: /^\d+\.\d{2}$/,
                $randomPhoneNumber: /^\d{3}-\d{3}-\d{4}$/,
                $randomPhoneNumberExt: /^\d{1,2}-\d{3}-\d{3}-\d{4}$/,
                $randomUUID: /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
                $randomHexColor: /^#[0-9a-f]{6}$/,
                $randomAlphaNumeric: /^[0-9a-z]$/,
                $randomPassword: /^\w{15}$/,
                $randomCompanySuffix: /^(Inc|and Sons|LLC|Group)$/,
                $randomCatsImage: /^https:\/\/picsum\.photos\/seed\/[\w-]+\/640\/480$/,
                $randomImageDataUri: /^data:image\/svg\+xml;/
            };

            _.forOwn(formats, function (format, name) {
                it(name + ' keeps its format', function () {
                    var i;

                    for (i = 0; i < 50; i++) {
                        expect(String(dynamicVariables[name].generator())).to.match(format);
                    }
                });
            });

            it('$randomIP returns an IPv4 address', function () {
                var i,
                    octets;

                for (i = 0; i < 50; i++) {
                    octets = dynamicVariables.$randomIP.generator().split('.');

                    expect(octets).to.have.lengthOf(4);
                    octets.forEach(function (octet) {
                        expect(octet).to.match(/^\d{1,3}$/);
                        expect(Number(octet)).to.be.within(0, 255);
                    });
                }
            });

            it('$randomIPV6 returns an IPv6 address', function () {
                var groups = dynamicVariables.$randomIPV6.generator().split(':');

                expect(groups).to.have.lengthOf(8);
                groups.forEach(function (group) {
                    expect(group).to.match(/^[0-9a-f]{1,4}$/);
                });
            });

            it('$randomDatePast and $randomDateFuture return dates in the past and future', function () {
                var now = Date.now();

                expect(dynamicVariables.$randomDatePast.generator().getTime()).to.be.below(now);
                expect(dynamicVariables.$randomDateFuture.generator().getTime()).to.be.above(now);
            });

            it('$randomBoolean returns a boolean', function () {
                expect(dynamicVariables.$randomBoolean.generator()).to.be.a('boolean');
            });
        });
    });
});
