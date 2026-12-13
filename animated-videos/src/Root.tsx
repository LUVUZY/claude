import {Composition} from 'remotion';
import {BuyersMind2D} from './TwoD';
import {BuyersMind3D} from './ThreeD';
import {TwoSellers, TWO_SELLERS_FRAMES} from './TwoSellers';
import {MaybeLater, MAYBE_LATER_FRAMES} from './MaybeLater';
import {CheapRisk, CHEAP_RISK_FRAMES} from './CheapRisk';
import {CheapRiskWide, WIDE_FRAMES} from './CheapRiskWide';
import {CryoCalibration} from './CryoCalibration';
import {NextTo, NEXT_TO_FRAMES} from './NextTo';
import {HookV2, HOOK_V2_FRAMES} from './HookV2';
import {ObsessBuyer, OBSESS_FRAMES} from './ObsessBuyer';
import {ThirdBuyer, THIRD_FRAMES} from './ThirdBuyer';
import {EveryMillionaire, EM_FRAMES} from './EveryMillionaire';
import {LineStyleTest, LINE_TEST_FRAMES} from './LineStyleTest';
import {LessTime, LESS_TIME_FRAMES} from './LessTime';
import {Decoy, DECOY_FRAMES} from './Decoy';
import {TwoMillionaires, TWO_MIL_FRAMES} from './TwoMillionaires';
import {FirstTenK, FIRST_10K_FRAMES} from './FirstTenK';
import {FirstTenKVertical, FIRST_10K_V_FRAMES} from './FirstTenKVertical';
import {CandyKid, CANDY_FRAMES} from './CandyKid';
import {Inventor, INVENTOR_FRAMES} from './Inventor';
import {Lottery, LOTTERY_FRAMES} from './Lottery';
import {Looks, LOOKS_FRAMES} from './Looks';
import {Grades, GRADES_FRAMES} from './Grades';
import {Bullied, BULLIED_FRAMES} from './Bullied';
import {RichCandy, RICH_CANDY_FRAMES} from './RichCandy';
import {BrokeIQ, BROKE_IQ_FRAMES} from './BrokeIQ';
import {SchoolMoney, SCHOOL_MONEY_FRAMES} from './SchoolMoney';
import {LamboBroke, LAMBO_FRAMES} from './LamboBroke';
import {MindTenSeconds, MIND_TEN_SECONDS_FRAMES} from './MindReel';
import {TrustMeter, TRUST_METER_FRAMES} from './TrustMeter';
import {GroupChat, GROUP_CHAT_FRAMES} from './GroupChat';
import {BrokeFriends, BROKE_FRIENDS_FRAMES} from './BrokeFriends';
import {FearOfLosing, FEAR_FRAMES} from './FearOfLosing';
import {WouldYouFlip, FLIP_FRAMES} from './WouldYouFlip';
import {TwentyK, TWENTYK_FRAMES} from './TwentyK';
import {HundredK, HUNDREDK_FRAMES} from './HundredK';
import {Penny, PENNY_FRAMES} from './Penny';
import {OneSale, ONESALE_FRAMES} from './OneSale';
import {Because, BECAUSE_FRAMES} from './Because';
import {Boring, BORING_FRAMES} from './Boring';
import {LawnKid, LAWNKID_FRAMES} from './LawnKid';
import {Tall, TALL_FRAMES} from './Tall';
import {Water, WATER_FRAMES} from './Water';
import {Mog, MOG_FRAMES} from './Mog';
import {Laughed, LAUGHED_FRAMES} from './Laughed';
import {CarWash, CARWASH_FRAMES} from './CarWash';
import {Teacher, TEACHER_FRAMES} from './Teacher';
import {Janitor, JANITOR_FRAMES} from './Janitor';
import {Deck, DECKS, DeckVideo, deckFrames, HookSlides, HOOK_COUNT} from './slides';
import {CaseFile, CASE_FILE_FRAMES} from './CaseFile';
import {SearchHistory, SEARCH_FRAMES, CommentSection, COMMENT_FRAMES, TypedDeleted, DM_FRAMES} from './NativeReels';
import {WhoTheyBecome, WTB_FRAMES} from './WhoTheyBecome';

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="BuyersMind2D" component={BuyersMind2D} durationInFrames={600} fps={30} width={1080} height={1920} />
    <Composition id="BuyersMind3D" component={BuyersMind3D} durationInFrames={480} fps={30} width={1080} height={1920} />
    <Composition id="TwoSellers" component={TwoSellers} durationInFrames={TWO_SELLERS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MaybeLater" component={MaybeLater} durationInFrames={MAYBE_LATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MaybeLaterDemoBeat" component={MaybeLater} defaultProps={{music: 'demo' as const}} durationInFrames={MAYBE_LATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MaybeLaterWithSong" component={MaybeLater} defaultProps={{music: 'song' as const}} durationInFrames={MAYBE_LATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MaybeLaterBeatGuide" component={MaybeLater} defaultProps={{music: 'guide' as const}} durationInFrames={MAYBE_LATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CheapRisk" component={CheapRisk} durationInFrames={CHEAP_RISK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CheapRiskMusicReady" component={CheapRisk} defaultProps={{music: 'none' as const}} durationInFrames={CHEAP_RISK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CheapRiskWide" component={CheapRiskWide} durationInFrames={WIDE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CheapRiskWideMusicReady" component={CheapRiskWide} defaultProps={{music: 'none' as const}} durationInFrames={WIDE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CryoCalibration" component={CryoCalibration} durationInFrames={130} fps={30} width={1920} height={1080} />
    <Composition id="NextTo" component={NextTo} durationInFrames={NEXT_TO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="NextToMusicReady" component={NextTo} defaultProps={{music: 'none' as const}} durationInFrames={NEXT_TO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="HookV2" component={HookV2} durationInFrames={HOOK_V2_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="ObsessBuyer" component={ObsessBuyer} durationInFrames={OBSESS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="ObsessBuyerMusicReady" component={ObsessBuyer} defaultProps={{music: 'none' as const}} durationInFrames={OBSESS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="ThirdBuyer" component={ThirdBuyer} durationInFrames={THIRD_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="ThirdBuyerMusicReady" component={ThirdBuyer} defaultProps={{music: 'none' as const}} durationInFrames={THIRD_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WhoTheyBecome" component={WhoTheyBecome} durationInFrames={WTB_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WhoTheyBecomeMusicReady" component={WhoTheyBecome} defaultProps={{music: 'none' as const}} durationInFrames={WTB_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="RichCandyTikTok" component={RichCandy} durationInFrames={RICH_CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RichCandyTikTokNoSong" component={RichCandy} defaultProps={{music: 'none' as const}} durationInFrames={RICH_CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="RichCandyWide" component={RichCandy} defaultProps={{wide: true}} durationInFrames={RICH_CANDY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="RichCandyWideNoSong" component={RichCandy} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={RICH_CANDY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BrokeIQTikTok" component={BrokeIQ} durationInFrames={BROKE_IQ_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BrokeIQTikTokNoSong" component={BrokeIQ} defaultProps={{music: 'none' as const}} durationInFrames={BROKE_IQ_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BrokeIQWide" component={BrokeIQ} defaultProps={{wide: true}} durationInFrames={BROKE_IQ_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BrokeIQWideNoSong" component={BrokeIQ} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={BROKE_IQ_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SchoolMoneyTikTok" component={SchoolMoney} durationInFrames={SCHOOL_MONEY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SchoolMoneyTikTokNoSong" component={SchoolMoney} defaultProps={{music: 'none' as const}} durationInFrames={SCHOOL_MONEY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SchoolMoneyWide" component={SchoolMoney} defaultProps={{wide: true}} durationInFrames={SCHOOL_MONEY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SchoolMoneyWideNoSong" component={SchoolMoney} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={SCHOOL_MONEY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LamboBrokeTikTok" component={LamboBroke} durationInFrames={LAMBO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LamboBrokeTikTokNoSong" component={LamboBroke} defaultProps={{music: 'none' as const}} durationInFrames={LAMBO_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LamboBrokeWide" component={LamboBroke} defaultProps={{wide: true}} durationInFrames={LAMBO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LamboBrokeWideNoSong" component={LamboBroke} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={LAMBO_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="MindTenSecondsTikTok" component={MindTenSeconds} durationInFrames={MIND_TEN_SECONDS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MindTenSecondsTikTokNoSong" component={MindTenSeconds} defaultProps={{music: 'none' as const}} durationInFrames={MIND_TEN_SECONDS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MindTenSecondsWide" component={MindTenSeconds} defaultProps={{wide: true}} durationInFrames={MIND_TEN_SECONDS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="MindTenSecondsWideNoSong" component={MindTenSeconds} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={MIND_TEN_SECONDS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TrustMeterTikTok" component={TrustMeter} durationInFrames={TRUST_METER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TrustMeterTikTokNoSong" component={TrustMeter} defaultProps={{music: 'none' as const}} durationInFrames={TRUST_METER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TrustMeterWide" component={TrustMeter} defaultProps={{wide: true}} durationInFrames={TRUST_METER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TrustMeterWideNoSong" component={TrustMeter} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={TRUST_METER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GroupChatTikTok" component={GroupChat} durationInFrames={GROUP_CHAT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GroupChatTikTokNoSong" component={GroupChat} defaultProps={{music: 'none' as const}} durationInFrames={GROUP_CHAT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GroupChatWide" component={GroupChat} defaultProps={{wide: true}} durationInFrames={GROUP_CHAT_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GroupChatWideNoSong" component={GroupChat} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={GROUP_CHAT_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CaseFileTikTok" component={CaseFile} durationInFrames={CASE_FILE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CaseFileTikTokNoSong" component={CaseFile} defaultProps={{music: 'none' as const}} durationInFrames={CASE_FILE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CaseFileWide" component={CaseFile} defaultProps={{wide: true}} durationInFrames={CASE_FILE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CaseFileWideNoSong" component={CaseFile} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={CASE_FILE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SearchHistoryTikTok" component={SearchHistory} durationInFrames={SEARCH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SearchHistoryTikTokNoSong" component={SearchHistory} defaultProps={{music: 'none' as const}} durationInFrames={SEARCH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="SearchHistoryWide" component={SearchHistory} defaultProps={{wide: true}} durationInFrames={SEARCH_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="SearchHistoryWideNoSong" component={SearchHistory} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={SEARCH_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CommentSectionTikTok" component={CommentSection} durationInFrames={COMMENT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CommentSectionTikTokNoSong" component={CommentSection} defaultProps={{music: 'none' as const}} durationInFrames={COMMENT_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CommentSectionWide" component={CommentSection} defaultProps={{wide: true}} durationInFrames={COMMENT_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CommentSectionWideNoSong" component={CommentSection} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={COMMENT_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TypedDeletedTikTok" component={TypedDeleted} durationInFrames={DM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TypedDeletedTikTokNoSong" component={TypedDeleted} defaultProps={{music: 'none' as const}} durationInFrames={DM_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TypedDeletedWide" component={TypedDeleted} defaultProps={{wide: true}} durationInFrames={DM_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TypedDeletedWideNoSong" component={TypedDeleted} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={DM_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BrokeFriendsTikTok" component={BrokeFriends} durationInFrames={BROKE_FRIENDS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BrokeFriendsTikTokNoSong" component={BrokeFriends} defaultProps={{music: 'none' as const}} durationInFrames={BROKE_FRIENDS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BrokeFriendsWide" component={BrokeFriends} defaultProps={{wide: true}} durationInFrames={BROKE_FRIENDS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BrokeFriendsWideNoSong" component={BrokeFriends} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={BROKE_FRIENDS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="FearOfLosingTikTok" component={FearOfLosing} durationInFrames={FEAR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FearOfLosingTikTokNoSong" component={FearOfLosing} defaultProps={{music: 'none' as const}} durationInFrames={FEAR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FearOfLosingWide" component={FearOfLosing} defaultProps={{wide: true}} durationInFrames={FEAR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="FearOfLosingWideNoSong" component={FearOfLosing} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={FEAR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WouldYouFlipTikTok" component={WouldYouFlip} durationInFrames={FLIP_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WouldYouFlipTikTokNoSong" component={WouldYouFlip} defaultProps={{music: 'none' as const}} durationInFrames={FLIP_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WouldYouFlipWide" component={WouldYouFlip} defaultProps={{wide: true}} durationInFrames={FLIP_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WouldYouFlipWideNoSong" component={WouldYouFlip} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={FLIP_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TwentyKTikTok" component={TwentyK} durationInFrames={TWENTYK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TwentyKTikTokNoSong" component={TwentyK} defaultProps={{music: 'none' as const}} durationInFrames={TWENTYK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TwentyKWide" component={TwentyK} defaultProps={{wide: true}} durationInFrames={TWENTYK_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TwentyKWideNoSong" component={TwentyK} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={TWENTYK_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Deck01" component={Deck} defaultProps={{deck: 'deck01'}} durationInFrames={DECKS.deck01.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck02" component={Deck} defaultProps={{deck: 'deck02'}} durationInFrames={DECKS.deck02.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck03" component={Deck} defaultProps={{deck: 'deck03'}} durationInFrames={DECKS.deck03.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck04" component={Deck} defaultProps={{deck: 'deck04'}} durationInFrames={DECKS.deck04.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck05" component={Deck} defaultProps={{deck: 'deck05'}} durationInFrames={DECKS.deck05.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck06" component={Deck} defaultProps={{deck: 'deck06'}} durationInFrames={DECKS.deck06.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck07" component={Deck} defaultProps={{deck: 'deck07'}} durationInFrames={DECKS.deck07.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck08" component={Deck} defaultProps={{deck: 'deck08'}} durationInFrames={DECKS.deck08.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck09" component={Deck} defaultProps={{deck: 'deck09'}} durationInFrames={DECKS.deck09.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck10" component={Deck} defaultProps={{deck: 'deck10'}} durationInFrames={DECKS.deck10.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck11" component={Deck} defaultProps={{deck: 'deck11'}} durationInFrames={DECKS.deck11.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck12" component={Deck} defaultProps={{deck: 'deck12'}} durationInFrames={DECKS.deck12.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck13" component={Deck} defaultProps={{deck: 'deck13'}} durationInFrames={DECKS.deck13.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck14" component={Deck} defaultProps={{deck: 'deck14'}} durationInFrames={DECKS.deck14.length} fps={30} width={1080} height={1440} />
    <Composition id="Deck01TikTok" component={DeckVideo} defaultProps={{deck: 'deck01'}} durationInFrames={deckFrames('deck01')} fps={30} width={1080} height={1920} />
    <Composition id="Deck02TikTok" component={DeckVideo} defaultProps={{deck: 'deck02'}} durationInFrames={deckFrames('deck02')} fps={30} width={1080} height={1920} />
    <Composition id="Deck03TikTok" component={DeckVideo} defaultProps={{deck: 'deck03'}} durationInFrames={deckFrames('deck03')} fps={30} width={1080} height={1920} />
    <Composition id="Deck04TikTok" component={DeckVideo} defaultProps={{deck: 'deck04'}} durationInFrames={deckFrames('deck04')} fps={30} width={1080} height={1920} />
    <Composition id="DeckHooks" component={HookSlides} durationInFrames={HOOK_COUNT} fps={30} width={1080} height={1440} />
    <Composition id="HundredKTikTok" component={HundredK} durationInFrames={HUNDREDK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HundredKTikTokNoSong" component={HundredK} defaultProps={{music: 'none' as const}} durationInFrames={HUNDREDK_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="HundredKWide" component={HundredK} defaultProps={{wide: true}} durationInFrames={HUNDREDK_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="HundredKWideNoSong" component={HundredK} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={HUNDREDK_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="PennyTikTok" component={Penny} durationInFrames={PENNY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PennyTikTokNoSong" component={Penny} defaultProps={{music: 'none' as const}} durationInFrames={PENNY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="PennyWide" component={Penny} defaultProps={{wide: true}} durationInFrames={PENNY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="PennyWideNoSong" component={Penny} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={PENNY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="OneSaleTikTok" component={OneSale} durationInFrames={ONESALE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OneSaleTikTokNoSong" component={OneSale} defaultProps={{music: 'none' as const}} durationInFrames={ONESALE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="OneSaleWide" component={OneSale} defaultProps={{wide: true}} durationInFrames={ONESALE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="OneSaleWideNoSong" component={OneSale} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={ONESALE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BecauseTikTok" component={Because} durationInFrames={BECAUSE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BecauseTikTokNoSong" component={Because} defaultProps={{music: 'none' as const}} durationInFrames={BECAUSE_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BecauseWide" component={Because} defaultProps={{wide: true}} durationInFrames={BECAUSE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BecauseWideNoSong" component={Because} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={BECAUSE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BoringTikTok" component={Boring} durationInFrames={BORING_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BoringTikTokNoSong" component={Boring} defaultProps={{music: 'none' as const}} durationInFrames={BORING_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BoringWide" component={Boring} defaultProps={{wide: true}} durationInFrames={BORING_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BoringWideNoSong" component={Boring} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={BORING_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LawnKidTikTok" component={LawnKid} durationInFrames={LAWNKID_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LawnKidTikTokNoSong" component={LawnKid} defaultProps={{music: 'none' as const}} durationInFrames={LAWNKID_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LawnKidWide" component={LawnKid} defaultProps={{wide: true}} durationInFrames={LAWNKID_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LawnKidWideNoSong" component={LawnKid} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={LAWNKID_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TallTikTok" component={Tall} durationInFrames={TALL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TallTikTokNoSong" component={Tall} defaultProps={{music: 'none' as const}} durationInFrames={TALL_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TallWide" component={Tall} defaultProps={{wide: true}} durationInFrames={TALL_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TallWideNoSong" component={Tall} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={TALL_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WaterTikTok" component={Water} durationInFrames={WATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WaterTikTokNoSong" component={Water} defaultProps={{music: 'none' as const}} durationInFrames={WATER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="WaterWide" component={Water} defaultProps={{wide: true}} durationInFrames={WATER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="WaterWideNoSong" component={Water} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={WATER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="MogTikTok" component={Mog} durationInFrames={MOG_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MogTikTokNoSong" component={Mog} defaultProps={{music: 'none' as const}} durationInFrames={MOG_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="MogWide" component={Mog} defaultProps={{wide: true}} durationInFrames={MOG_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="MogWideNoSong" component={Mog} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={MOG_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LaughedTikTok" component={Laughed} durationInFrames={LAUGHED_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LaughedTikTokNoSong" component={Laughed} defaultProps={{music: 'none' as const}} durationInFrames={LAUGHED_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LaughedWide" component={Laughed} defaultProps={{wide: true}} durationInFrames={LAUGHED_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LaughedWideNoSong" component={Laughed} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={LAUGHED_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CarWashTikTok" component={CarWash} durationInFrames={CARWASH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CarWashTikTokNoSong" component={CarWash} defaultProps={{music: 'none' as const}} durationInFrames={CARWASH_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CarWashWide" component={CarWash} defaultProps={{wide: true}} durationInFrames={CARWASH_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CarWashWideNoSong" component={CarWash} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={CARWASH_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TeacherTikTok" component={Teacher} durationInFrames={TEACHER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TeacherTikTokNoSong" component={Teacher} defaultProps={{music: 'none' as const}} durationInFrames={TEACHER_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="TeacherWide" component={Teacher} defaultProps={{wide: true}} durationInFrames={TEACHER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TeacherWideNoSong" component={Teacher} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={TEACHER_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="JanitorTikTok" component={Janitor} durationInFrames={JANITOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="JanitorTikTokNoSong" component={Janitor} defaultProps={{music: 'none' as const}} durationInFrames={JANITOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="JanitorWide" component={Janitor} defaultProps={{wide: true}} durationInFrames={JANITOR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="JanitorWideNoSong" component={Janitor} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={JANITOR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GradesTikTok" component={Grades} durationInFrames={GRADES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GradesTikTokNoSong" component={Grades} defaultProps={{music: 'none' as const}} durationInFrames={GRADES_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="GradesWide" component={Grades} defaultProps={{wide: true}} durationInFrames={GRADES_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="GradesWideNoSong" component={Grades} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={GRADES_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BulliedTikTok" component={Bullied} durationInFrames={BULLIED_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BulliedTikTokNoSong" component={Bullied} defaultProps={{music: 'none' as const}} durationInFrames={BULLIED_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="BulliedWide" component={Bullied} defaultProps={{wide: true}} durationInFrames={BULLIED_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="BulliedWideNoSong" component={Bullied} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={BULLIED_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LooksTikTok" component={Looks} durationInFrames={LOOKS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LooksTikTokNoSong" component={Looks} defaultProps={{music: 'none' as const}} durationInFrames={LOOKS_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LooksWide" component={Looks} defaultProps={{wide: true}} durationInFrames={LOOKS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LooksWideNoSong" component={Looks} defaultProps={{wide: true, music: 'none' as const}} durationInFrames={LOOKS_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LotteryTikTok" component={Lottery} defaultProps={{tiktok: true}} durationInFrames={LOTTERY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LotteryTikTokNoSong" component={Lottery} defaultProps={{tiktok: true, music: 'none' as const}} durationInFrames={LOTTERY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="LotteryWideNoSong" component={Lottery} defaultProps={{wide: true, tiktok: false, music: 'none' as const}} durationInFrames={LOTTERY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LotteryWide" component={Lottery} defaultProps={{wide: true, tiktok: false}} durationInFrames={LOTTERY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="InventorEdgy" component={Inventor} defaultProps={{take: 'edgy' as const}} durationInFrames={INVENTOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InventorTikTok" component={Inventor} defaultProps={{take: 'edgy' as const, tiktok: true}} durationInFrames={INVENTOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InventorClean" component={Inventor} defaultProps={{take: 'clean' as const}} durationInFrames={INVENTOR_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="InventorEdgyWide" component={Inventor} defaultProps={{take: 'edgy' as const, wide: true}} durationInFrames={INVENTOR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="InventorCleanWide" component={Inventor} defaultProps={{take: 'clean' as const, wide: true}} durationInFrames={INVENTOR_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CandyKid" component={CandyKid} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CandyKidFastHook" component={CandyKid} defaultProps={{fastHook: true}} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CandyKidNoGrid" component={CandyKid} defaultProps={{grid: false}} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CandyKidWide" component={CandyKid} defaultProps={{grid: false, wide: true}} durationInFrames={CANDY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CandyKidLoud" component={CandyKid} defaultProps={{grid: false, music: 'loud' as const}} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CandyKidWideLoud" component={CandyKid} defaultProps={{grid: false, wide: true, music: 'loud' as const}} durationInFrames={CANDY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CandyKidNoSong" component={CandyKid} defaultProps={{grid: false, music: 'none' as const}} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="CandyKidWideNoSong" component={CandyKid} defaultProps={{grid: false, wide: true, music: 'none' as const}} durationInFrames={CANDY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="CandyKidMusicReady" component={CandyKid} defaultProps={{music: 'none' as const}} durationInFrames={CANDY_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FirstTenKVerticalGrid" component={FirstTenKVertical} defaultProps={{grid: true}} durationInFrames={FIRST_10K_V_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FirstTenKVerticalPlain" component={FirstTenKVertical} defaultProps={{grid: false}} durationInFrames={FIRST_10K_V_FRAMES} fps={30} width={1080} height={1920} />
    <Composition id="FirstTenK" component={FirstTenK} durationInFrames={FIRST_10K_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="FirstTenKMusicReady" component={FirstTenK} defaultProps={{music: 'none' as const}} durationInFrames={FIRST_10K_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TwoMillionaires" component={TwoMillionaires} durationInFrames={TWO_MIL_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="TwoMillionairesMusicReady" component={TwoMillionaires} defaultProps={{music: 'none' as const}} durationInFrames={TWO_MIL_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Decoy" component={Decoy} durationInFrames={DECOY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="DecoyMusicReady" component={Decoy} defaultProps={{music: 'none' as const}} durationInFrames={DECOY_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LessTime" component={LessTime} durationInFrames={LESS_TIME_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LessTimeMusicReady" component={LessTime} defaultProps={{music: 'none' as const}} durationInFrames={LESS_TIME_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="LineStyleTest" component={LineStyleTest} durationInFrames={LINE_TEST_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EveryMillionaire" component={EveryMillionaire} durationInFrames={EM_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="EveryMillionaireMusicReady" component={EveryMillionaire} defaultProps={{music: 'none' as const}} durationInFrames={EM_FRAMES} fps={30} width={1920} height={1080} />
  </>
);
