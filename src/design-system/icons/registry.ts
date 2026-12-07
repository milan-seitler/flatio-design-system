import cross from './svg/cross.svg';
import plusSmall from './svg/plus-small.svg';
import minusSmall from './svg/minus-small.svg';
import userLogout from './svg/user-logout.svg';
import envelope from './svg/envelope.svg';
import phoneCall from './svg/phone-call.svg';
import guideBook from './svg/guide-book.svg';
import messageQuestion from './svg/message-question.svg';
import settings from './svg/settings.svg';
import user from './svg/user.svg';
import marker from './svg/marker.svg';
import check from './svg/check.svg';
import angleSmallDown from './svg/angle-small-down.svg';
import angleSmallUp from './svg/angle-small-up.svg';
import angleSmallRight from './svg/angle-small-right.svg';
import angleSmallLeft from './svg/angle-small-left.svg';
import clockFive from './svg/clock-five.svg';
import calendarDay from './svg/calendar-day.svg';
import checkInCalendar from './svg/check-in-calendar.svg';
import checkOutCalendar from './svg/check-out-calendar.svg';
import pencil from './svg/pencil.svg';
import home from './svg/home.svg';
import calendarLinesPen from './svg/calendar-lines-pen.svg';
import messages from './svg/messages.svg';
import creditCard from './svg/credit-card.svg';
import digitalPayment from './svg/digital-payment.svg';
import bank from './svg/bank.svg';
import document from './svg/document.svg';
import copy from './svg/copy.svg';
import upload from './svg/upload.svg';
import starCommentAlt from './svg/star-comment-alt.svg';
import ticket from './svg/ticket.svg';
import gift from './svg/gift.svg';

export const iconRegistry = {
  cross,
  'plus-small': plusSmall,
  'minus-small': minusSmall,
  'user-logout': userLogout,
  'marker': marker,
  'user': user,
  'settings': settings,
  'message-question': messageQuestion,
  'guide-book': guideBook,
  'envelope': envelope,
  'phone-call': phoneCall,

  'clock-five': clockFive,
  'angle-small-left': angleSmallLeft,
  'angle-small-right': angleSmallRight,
  'angle-small-down': angleSmallDown,
  'angle-small-up': angleSmallUp,
  'check': check,

  'calendar-day': calendarDay,
  'check-in-calendar': checkInCalendar,
  'check-out-calendar': checkOutCalendar,
  pencil,
  home,
  'calendar-lines-pen': calendarLinesPen,
  messages,
  'credit-card': creditCard,
  'digital-payment': digitalPayment,
  bank,
  document,
  copy,
  upload,
  'star-comment-alt': starCommentAlt,
  ticket,
  gift,
} as const;

export type IconName = keyof typeof iconRegistry;
