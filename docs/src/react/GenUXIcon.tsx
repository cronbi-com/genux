import genux from '../data/genux.json';

export type IconLibrary = keyof typeof genux.icons;
export type GenUXIconName =
  | keyof typeof genux.icons.phosphor.icons
  | 'minus'
  | 'trash'
  | 'x'
  | 'smiley'
  | 'smiley-sad'
  | 'sun'
  | 'moon'
  | 'arrows-out-simple'
  | 'house'
  | 'lock-simple'
  | 'caret-down'
  | 'caret-right'
  | 'list'
  | 'user'
  | 'users'
  | 'bell'
  | 'folder'
  | 'file-text'
  | 'squares-four'
  | 'calendar-blank'
  | 'chart-bar'
  | 'sidebar-simple'
  | 'brain'
  | 'lightbulb'
  | 'chat-circle'
  | 'sparkle';

// Phosphor core 2.1.1, regular weight; the existing /licenses/ page carries its MIT notice.
// https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/minus.svg
// https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/trash.svg
// https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/x.svg
// https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/smiley.svg
// https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/smiley-sad.svg
const extraPhosphor = {
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/arrows-out-simple.svg
  'arrows-out-simple': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M216,48V96a8,8,0,0,1-16,0V67.31l-50.34,50.35a8,8,0,0,1-11.32-11.32L188.69,56H160a8,8,0,0,1,0-16h48A8,8,0,0,1,216,48ZM106.34,138.34,56,188.69V160a8,8,0,0,0-16,0v48a8,8,0,0,0,8,8H96a8,8,0,0,0,0-16H67.31l50.35-50.34a8,8,0,0,0-11.32-11.32Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/house.svg
  house: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M219.31,108.68l-80-80a16,16,0,0,0-22.62,0l-80,80A15.87,15.87,0,0,0,32,120v96a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V160h32v56a8,8,0,0,0,8,8h64a8,8,0,0,0,8-8V120A15.87,15.87,0,0,0,219.31,108.68ZM208,208H160V152a8,8,0,0,0-8-8H104a8,8,0,0,0-8,8v56H48V120l80-80,80,80Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/sun.svg
  sun: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/moon.svg
  moon: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/lock-simple.svg
  'lock-simple': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M208,80H176V56a48,48,0,0,0-96,0V80H48A16,16,0,0,0,32,96V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V96A16,16,0,0,0,208,80ZM96,56a32,32,0,0,1,64,0V80H96ZM208,208H48V96H208V208Z',
      },
    ],
  },

  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/caret-down.svg
  'caret-down': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/caret-right.svg
  'caret-right': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M181.66,133.66l-80,80a8,8,0,0,1-11.32-11.32L164.69,128,90.34,53.66a8,8,0,0,1,11.32-11.32l80,80A8,8,0,0,1,181.66,133.66Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/list.svg
  list: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/user.svg
  user: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M230.92,212c-15.23-26.33-38.7-45.21-66.09-54.16a72,72,0,1,0-73.66,0C63.78,166.78,40.31,185.66,25.08,212a8,8,0,1,0,13.85,8c18.84-32.56,52.14-52,89.07-52s70.23,19.44,89.07,52a8,8,0,1,0,13.85-8ZM72,96a56,56,0,1,1,56,56A56.06,56.06,0,0,1,72,96Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/users.svg
  users: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M117.25,157.92a60,60,0,1,0-66.5,0A95.83,95.83,0,0,0,3.53,195.63a8,8,0,1,0,13.4,8.74,80,80,0,0,1,134.14,0,8,8,0,0,0,13.4-8.74A95.83,95.83,0,0,0,117.25,157.92ZM40,108a44,44,0,1,1,44,44A44.05,44.05,0,0,1,40,108Zm210.14,98.7a8,8,0,0,1-11.07-2.33A79.83,79.83,0,0,0,172,168a8,8,0,0,1,0-16,44,44,0,1,0-16.34-84.87,8,8,0,1,1-5.94-14.85,60,60,0,0,1,55.53,105.64,95.83,95.83,0,0,1,47.22,37.71A8,8,0,0,1,250.14,206.7Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/bell.svg
  bell: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M221.8,175.94C216.25,166.38,208,139.33,208,104a80,80,0,1,0-160,0c0,35.34-8.26,62.38-13.81,71.94A16,16,0,0,0,48,200H88.81a40,40,0,0,0,78.38,0H208a16,16,0,0,0,13.8-24.06ZM128,216a24,24,0,0,1-22.62-16h45.24A24,24,0,0,1,128,216ZM48,184c7.7-13.24,16-43.92,16-80a64,64,0,1,1,128,0c0,36.05,8.28,66.73,16,80Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/folder.svg
  folder: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M216,72H131.31L104,44.69A15.86,15.86,0,0,0,92.69,40H40A16,16,0,0,0,24,56V200.62A15.4,15.4,0,0,0,39.38,216H216.89A15.13,15.13,0,0,0,232,200.89V88A16,16,0,0,0,216,72ZM40,56H92.69l16,16H40ZM216,200H40V88H216Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/file-text.svg
  'file-text': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/squares-four.svg
  'squares-four': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M104,40H56A16,16,0,0,0,40,56v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,104,40Zm0,64H56V56h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V56A16,16,0,0,0,200,40Zm0,64H152V56h48v48Zm-96,32H56a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,104,136Zm0,64H56V152h48v48Zm96-64H152a16,16,0,0,0-16,16v48a16,16,0,0,0,16,16h48a16,16,0,0,0,16-16V152A16,16,0,0,0,200,136Zm0,64H152V152h48v48Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/calendar-blank.svg
  'calendar-blank': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/chart-bar.svg
  'chart-bar': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/sidebar-simple.svg
  'sidebar-simple': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM40,56H80V200H40ZM216,200H96V56H216V200Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/brain.svg
  brain: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M248,124a56.11,56.11,0,0,0-32-50.61V72a48,48,0,0,0-88-26.49A48,48,0,0,0,40,72v1.39a56,56,0,0,0,0,101.2V176a48,48,0,0,0,88,26.49A48,48,0,0,0,216,176v-1.41A56.09,56.09,0,0,0,248,124ZM88,208a32,32,0,0,1-31.81-28.56A55.87,55.87,0,0,0,64,180h8a8,8,0,0,0,0-16H64A40,40,0,0,1,50.67,86.27,8,8,0,0,0,56,78.73V72a32,32,0,0,1,64,0v68.26A47.8,47.8,0,0,0,88,128a8,8,0,0,0,0,16,32,32,0,0,1,0,64Zm104-44h-8a8,8,0,0,0,0,16h8a55.87,55.87,0,0,0,7.81-.56A32,32,0,1,1,168,144a8,8,0,0,0,0-16,47.8,47.8,0,0,0-32,12.26V72a32,32,0,0,1,64,0v6.73a8,8,0,0,0,5.33,7.54A40,40,0,0,1,192,164Zm16-52a8,8,0,0,1-8,8h-4a36,36,0,0,1-36-36V80a8,8,0,0,1,16,0v4a20,20,0,0,0,20,20h4A8,8,0,0,1,208,112ZM60,120H56a8,8,0,0,1,0-16h4A20,20,0,0,0,80,84V80a8,8,0,0,1,16,0v4A36,36,0,0,1,60,120Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/lightbulb.svg
  lightbulb: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/chat-circle.svg
  'chat-circle': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M128,24A104,104,0,0,0,36.18,176.88L24.83,210.93a16,16,0,0,0,20.24,20.24l34.05-11.35A104,104,0,1,0,128,24Zm0,192a87.87,87.87,0,0,1-44.06-11.81,8,8,0,0,0-6.54-.67L40,216,52.47,178.6a8,8,0,0,0-.66-6.54A88,88,0,1,1,128,216Z',
      },
    ],
  },
  // https://cdn.jsdelivr.net/npm/@phosphor-icons/core@2.1.1/assets/regular/sparkle.svg
  sparkle: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M197.58,129.06,146,110l-19-51.62a15.92,15.92,0,0,0-29.88,0L78,110l-51.62,19a15.92,15.92,0,0,0,0,29.88L78,178l19,51.62a15.92,15.92,0,0,0,29.88,0L146,178l51.62-19a15.92,15.92,0,0,0,0-29.88ZM137,164.22a8,8,0,0,0-4.74,4.74L112,223.85,91.78,169A8,8,0,0,0,87,164.22L32.15,144,87,123.78A8,8,0,0,0,91.78,119L112,64.15,132.22,119a8,8,0,0,0,4.74,4.74L191.85,144ZM144,40a8,8,0,0,1,8-8h16V16a8,8,0,0,1,16,0V32h16a8,8,0,0,1,0,16H184V64a8,8,0,0,1-16,0V48H152A8,8,0,0,1,144,40ZM248,88a8,8,0,0,1-8,8h-8v8a8,8,0,0,1-16,0V96h-8a8,8,0,0,1,0-16h8V72a8,8,0,0,1,16,0v8h8A8,8,0,0,1,248,88Z',
      },
    ],
  },

  smiley: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.07,48c-10.29,17.79-27.4,28-46.93,28s-36.63-10.2-46.92-28a8,8,0,1,1,13.84-8c7.47,12.91,19.21,20,33.08,20s25.61-7.1,33.07-20a8,8,0,0,1,13.86,8Z',
      },
    ],
  },
  'smiley-sad': {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216ZM80,108a12,12,0,1,1,12,12A12,12,0,0,1,80,108Zm96,0a12,12,0,1,1-12-12A12,12,0,0,1,176,108Zm-1.08,64a8,8,0,1,1-13.84,8c-7.47-12.91-19.21-20-33.08-20s-25.61,7.1-33.08,20a8,8,0,1,1-13.84-8c10.29-17.79,27.39-28,46.92-28S164.63,154.2,174.92,172Z',
      },
    ],
  },
  x: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z',
      },
    ],
  },
  minus: {
    viewBox: '0 0 256 256',
    paths: [{ d: 'M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128Z' }],
  },
  trash: {
    viewBox: '0 0 256 256',
    paths: [
      {
        d: 'M216,48H176V40a24,24,0,0,0-24-24H104A24,24,0,0,0,80,40v8H40a8,8,0,0,0,0,16h8V208a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V64h8a8,8,0,0,0,0-16ZM96,40a8,8,0,0,1,8-8h48a8,8,0,0,1,8,8v8H96Zm96,168H64V64H192ZM112,104v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Zm48,0v64a8,8,0,0,1-16,0V104a8,8,0,0,1,16,0Z',
      },
    ],
  },
};

/** Every registered name, for pickers and validation. */
export const genuxIconNames = [
  ...Object.keys(genux.icons.phosphor.icons),
  ...Object.keys(extraPhosphor),
] as readonly GenUXIconName[];

export default function GenUXIcon({
  name,
  library = 'phosphor',
  className = 'genux-icon',
  motion,
}: {
  name: string;
  library?: IconLibrary;
  className?: string;
  motion?: string;
}) {
  const local = Object.hasOwn(extraPhosphor, name);
  const catalog = genux.icons[library].icons;
  const icon = local
    ? extraPhosphor[name as keyof typeof extraPhosphor]
    : Object.hasOwn(catalog, name)
      ? catalog[name as keyof typeof catalog]
      : null;
  if (!icon) return null;
  return (
    <svg
      className={className}
      viewBox={icon.viewBox}
      fill="currentColor"
      width="20"
      height="20"
      aria-hidden="true"
      focusable="false"
      data-icon-library={local ? 'phosphor' : library}
      data-icon-name={name}
      data-icon-motion={motion}
    >
      {icon.paths.map((path, index) => (
        <path key={index} {...path} />
      ))}
    </svg>
  );
}
