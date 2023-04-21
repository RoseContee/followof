<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    /**
     * Run the database seeds.
     *
     * @return void
     */
    public function run()
    {
        Faq::upsert([
            'type' => 'home',
            'question' => 'Why should I follow my old followers?',
            'answer' => 'It’s much easier to sell to an old fan of yours than to constantly find new fans, so don’t waste all these existing fans you’ve built up!

By following expired fans, a number of them will see that and resub to you straight away. It’s possible they didn’t even realize they had unsubbed, we have spoken to many fans who’s subscription was cancelled without them knowing it!

Once you’re following a fan, you’re able to send mass DMs directly to them, you can send them sneak peaks of new content they are missing and resub offers etc to get them to come back.

You are also able to send out mass PPV messages to all users you are following, so you can continue to generate sales from these old fans even if they are not resubbed!',
            'order' => 1,
        ], [
            'type' => 'home',
            'question' => 'Is it safe?',
            'answer' => 'Yes! The tool only performs actions that are possible for you to do manually yourself (although trying to do this manually can be incredibly frustrating and time consuming).

We will never ask you for your onlyfans log in info, the tool will run in your own browser using your own connection / IP so onlyfans won’t be able to tell it’s not you doing these actions.

You have full control of the tool, you can see all the actions it’s performing and turn it on / off whenever you like from your dashboard.',
            'order' => 2,
        ], [
            'type' => 'home',
            'question' => 'How does it work?',
            'answer' => 'Simply create an account by clicking the “Start my free trial” button and follow the instructions to get the google chrome extension on your browser. Once added you just need to click one button and the tool will do the rest for you!

It’s 100% free to try, so you can test it out to see if it adds value to you, and if it’s not for you, no problem! One click on the tool and it will stop following your fans, and another click will remove the extension from your browser completely.',
            'order' => 3,
        ], [
            'type' => 'home',
            'question' => 'Will if follow all of my fans?',
            'answer' => 'You can set the tool to follow all your fans, just active or just expired.

The tool will only follow free accounts and skip any premium (paid for) accounts.

You can also easily flag certain fans as “do not follow” and it will not follow those accounts.',
            'order' => 4,
        ], [
            'type' => 'home',
            'question' => 'How many fans can I follow?',
            'answer' => 'Currently, there is no limit no how many fans you can follow which is why this is a fantastic way to easily boost your income.

However Onlyfans may remove the ability to follow old fans at any time (it has done recently in the past). So we recommend you try follow as many people as soon as you can to lock in those followers before they remove this feature again.',
            'order' => 5,
        ], [
            'type' => 'home',
            'question' => 'I have another question or a feature suggestion to improve the tool…',
            'answer' => 'Please click the contact page at the top of the page and let us know! :)',
            'order' => 6,
        ], [
            'type' => 'dashboard',
            'question' => 'Why do I need to be use a desktop version of chrome?',
            'answer' => 'The tool is an extension that sits on your chrome browser which can then perform actions on your behalf. Unfortunately mobile devices do not support chrome extensions.

You should be able to use any desktop version of chrome (on windows or apple) and it will work.

If you need a firefox extension please contact us and let us know.',
            'order' => 1,
        ], [
            'type' => 'dashboard',
            'question' => 'Do I need to be online for this run the tool?',
            'answer' => 'Yes, the tool uses your connection to perform any action, that way onlyfans will only see you performing actions on your account and not some random 3rd party.

You don’t need to be on this website or onlyfans, as long as you set the tool off, you can continue to use chrome on other websites, or minimise it and do other things on your computer and the tool will continue to run.

We are looking into building a virtual computer version of the extension that you can log into once and it will continue to run even if you’re offline. If you are interested in being in our test group for this please get in contact with us.',
            'order' => 2,
        ], [
            'type' => 'dashboard',
            'question' => 'The extension isn’t connecting to OF / it’s not working?',
            'answer' => 'If the tool has never worked (it was unable to scan, or follow), please open onlyfans in another browser and check you are logged in. If you are, please contact us to look into it.

If the tool has worked previously and is not currently working, the most common reason for this is that onlyfans is either down or running slowly. Please try waiting some minutes and then trying again, and if still not working, restart the browser try again.',
            'order' => 3,
        ], [
            'type' => 'dashboard',
            'question' => 'The extension is saying "No more fans to follow" even though I still have "pending" fans.',
            'answer' => 'Run the scan again in the extension completely before starting to follow fans and it should work! If not, please contact us.',
            'order' => 4,
        ], [
            'type' => 'dashboard',
            'question' => 'Why can I only follow a certain maximum number of fans each day?',
            'answer' => 'If you are following 100+ fans and then the tool is stopping, it’s possible you are hitting the daily onlyfans limit.

Onlyfans changes this limit often, and from our experimenting it is different for everyone depending on if you have previously followed the fan before and some other factors.

The tool will automatically pause and start again the next day if you have hit the limit.',
            'order' => 5,
        ], [
            'type' => 'dashboard',
            'question' => 'Why am I not able to follow as many fans as it says I have?',
            'answer' => 'Even though you might have 10,000 total fans, it might only be possible to follow say 8,000.

This is for a number of reasons, some fans might have the follow option turned off, or more commonly the accounts might be inactive due to being deleted, banned etc, and therefore it’s not possible to follow them any more.',
            'order' => 6,
        ], [
            'type' => 'dashboard',
            'question' => 'The extension is stuck on the "Checking your onlyfans account. Please wait a moment...” message, why?',
            'answer' => 'When this happens, normally it means onlyfans is not responding or loading very slow.

Please wait 5 – 10 minutes and try again. If the problem is still happening after a while and onlyfans is running fine, please restart your browser and if still not fixed, please contact us.',
            'order' => 7,
        ], [
            'type' => 'dashboard',
            'question' => 'Can I use the tool in incognito mode?',
            'answer' => 'No, you have to log into your OF account in your normal browser for the extension to work.

If you have more than 1 OF account you would like to run the extension on, please get in contact with us and we can add multi user support for you.',
            'order' => 8,
        ], [
            'type' => 'dashboard',
            'question' => 'Why does scanning for fans take so long?',
            'answer' => 'Every time the scan runs, it needs to check ALL your fans, and the speed the extension can do that is limited by the onlyfans website. Some days are quicker than others depending on if onlyfans is running slowly that day.

You don’t need to sit and watch the scan running though… once you set the scan running, you can get on with anything else on your computer and leave it running in the background.

If you have a lot of subs, we recommend changing the scan frequency to run something like once a week (or doing it manually when you need to).',
            'order' => 9,
        ], [
            'type' => 'dashboard',
            'question' => 'I have a suggestion on how to improve the tool.',
            'answer' => 'Please contact us and let us know any ideas you have for the tool and we can try implement them for you!',
            'order' => 10,
        ], [
            'type' => 'tip',
            'question' => 'Turn on the time waster helper!',
            'answer' => 'This should be turned on by default, but make sure it is...

Once you have the extension installed, go to your inbox and open up a message, at the top of the page you will see the “time waster helper” info. This will show you if that particular fan has an active sub to you, has resub turned on and how much they have spent on you… using this information can quickly help you avoid all those people that are just going to waste your time!',
            'order' => 1,
        ], [
            'type' => 'tip',
            'question' => 'Unfollow and skip annoying users.',
            'answer' => 'If you have certain fans that are rude, annoying or a time waste, make sure you flag them to “skip follow” so the tool doesn’t follow them.

You can do this 2 ways… either in the user table on your dashboard, find the user and click the 3 dots next to that row on the right side. Or you can do it directly on onlyfans in the inbox, when you get an annoying message, simply click the “don’t follow” link at the top next to their username.',
            'order' => 2,
        ], [
            'type' => 'tip',
            'question' => 'Follow soon and often',
            'answer' => 'Being able to send out mass messages to your old subs is very powerful, however we don’t know how much longer onlyfans will let users do this. They recently turned this feature off and only turned it on again due to the hugely negative response from the creators.

So we recommend to take of advantage of it as soon as you can as we never know when it will be gone again.',
            'order' => 3,
        ], [
            'type' => 'tip',
            'question' => 'You don’t need to scan every day',
            'answer' => 'Depending on how many new fans you get each week, and how many you still have to follow, maybe you only need to run the scan full one time once a week maximum, for some even less.

Scanning all fans can take time, unfortunately this is due to onlyfans limits. But if you set the scan to run, you can get on with something else on your computer and leave it running in the background.',
            'order' => 4,
        ], [
            'type' => 'tip',
            'question' => 'Getting old subs back',
            'answer' => 'We find one of the best ways to get old fans subbed back is to regularly send a mass messages out to them with a couple of “sneak peaks” of recent content that they have missed and to sub back to see the rest of that set etc.

You can combine this with a discount for expired fans (you can add a new one of these in your promotions), and include the discount they will get in the text of the message you send.

Make sure when sending out these mass messages to people you are following, you exclude “Active” fans so as they already have an active subscription.',
            'order' => 5,
        ], [
            'type' => 'tip',
            'question' => 'Your renewal link',
            'answer' => 'It’s a good idea whenever you message expired fans asking them to come back to include your renew link directly in the message.

Your renewal link is https://onlyfans.com/YOUROFUSERNAME?enable_renew=1',
            'order' => 6,
        ], [
            'type' => 'tip',
            'question' => 'Schedule your posts and messages',
            'answer' => 'This is personal preference, but we have found that spending some time planning out and queuing up your upcoming posts and messages really helps reduce the anxiety of having to constantly find something to post.

We tend to queue at least 1 months’ worth of posts, as well as the weekly resub reminders to old fans and PPV mass DMs queued and ready to be sent out automatically.',
            'order' => 7,
        ], [
            'type' => 'tip',
            'question' => 'Recycle PPV content.',
            'answer' => 'This is one of our favorite tips that has really helped boost sales with very little effort and is reusing old content!

After some time has passed since sending an older PPV, go to your “Mass messages statistics” page, click on “Message buyers” who have bought a specific PPV, you can then add this group of buyers to a list, call it for example “Bought name of PPV”.

You can then “unsend” that specific PPV message (not necessary, but we like to do it), and then send that same PPV out again, but exclude the list that has previously bought it, that way you don’t run the risk of a fan buying the same content twice.

This can be continued every few months with the same content, over and over…  you can experiment with different wording, pricing, preview image etc also each time to see what works best for you and gets the highest open rates.',
            'order' => 8,
        ], [
            'type' => 'tip',
            'question' => 'Experiment with pricing',
            'answer' => 'Experiment with both your profile price and PPV prices… a lot of creators will arbitrarily pick a price when they start, and stick with it forever without trying other prices.

For example… If you always charge $10 for a PPV, try making one of them $20, $30 etc and comparing the open rates in your message statistics page. If you are able to double the price, and the sales don’t fall 50%, then it’s worth trying this price more often. Similarity, if you can reduce the price by 50% but you get 4x more opens than normal, then you could try this more.

And remember, you can experiment with pricing for the same PPV you have previously sent out… and send out older PPVs at “limited time 50% discounts” etc, just remember to exclude buyers that have already bought this set.',
            'order' => 9,
        ], [
            'type' => 'tip',
            'question' => 'Experiment with limited availability',
            'answer' => 'One thing that has worked well for us is having limited content that won’t be available ever again after 24 / 48 hours.

You can make it themed (Xmas set, Easter video, Birthday Pics etc etc), or just some monthly theme (January’s limited video), or can just go with a “weekly mystery pic” etc etc.

And when you send this out make it clear it’s this content will only be available for the next 24 hours and after this you will be unsending the message and if you miss it, it won’t ever be available ever again.

It’s worth making a post 24 – 48 hours on your profile / as a dm letting people know when you will be sending it out, so if they don’t want to miss it, be sure to check their DMs on that date!

You can also do a similar thing, but instead of making it unavailable, increasing the price. So for the next 24 hours it will be 50% off, and after this the price going forward will be x…',
            'order' => 10,
        ], [
            'type' => 'tip',
            'question' => 'Contact us!',
            'answer' => 'If you have any questions, something you don’t like or ideas how we can improve the tool for you, please contact us and let us know we are always looking for ways to improve the tool.',
            'order' => 11,
        ]);
    }
}
