import {
  SiTypescript,
  SiTailwindcss,
  SiMui,
  SiExpo,
  SiVite,
  SiPostman,
  SiSpringboot,
  SiNextdotjs,
  SiReactquery,
  SiSupabase,
  SiVitest,
  SiElectron,
} from 'react-icons/si';
import { IoLogoJavascript, IoLogoFirebase, IoLogoHtml5 } from 'react-icons/io5';
import { FaReact, FaCss3Alt, FaJava } from 'react-icons/fa6';
import { TbBrandReactNative } from 'react-icons/tb';
import { BiLogoRedux } from 'react-icons/bi';
import { FaGitAlt } from 'react-icons/fa';
import { FcLinux } from 'react-icons/fc';

import { blue, deepPurple, green, orange, teal, yellow } from '@mui/material/colors';

export const skillsdata = [
  {
    title: 'TypeScript',
    icons: <SiTypescript style={{ marginLeft: 'auto', marginRight: 'auto' }} color={blue[500]} size={44} />,
  },
  {
    title: 'React.js',
    icons: <FaReact style={{ marginLeft: 'auto', marginRight: 'auto' }} color={blue[600]} size={44} />,
  },
  {
    title: 'Next.js',
    icons: <SiNextdotjs style={{ marginLeft: 'auto', marginRight: 'auto' }} size={44} />,
  },
  {
    title: 'React Native',
    icons: <TbBrandReactNative style={{ marginLeft: 'auto', marginRight: 'auto' }} color="#06B6D4" size={44} />,
  },
  {
    title: 'Expo',
    icons: <SiExpo style={{ marginLeft: 'auto', marginRight: 'auto' }} size={44} />,
  },
  {
    title: 'JavaScript',
    icons: <IoLogoJavascript style={{ marginLeft: 'auto', marginRight: 'auto' }} size={44} color={yellow[600]} />,
  },
  {
    title: 'Tailwind CSS',
    icons: <SiTailwindcss style={{ marginLeft: 'auto', marginRight: 'auto' }} color={blue[400]} size={44} />,
  },
  {
    title: 'Redux Toolkit',
    icons: <BiLogoRedux style={{ marginLeft: 'auto', marginRight: 'auto' }} color={deepPurple[600]} size={44} />,
  },
  {
    title: 'TanStack Query',
    icons: <SiReactquery style={{ marginLeft: 'auto', marginRight: 'auto' }} color="#FF4154" size={44} />,
  },
  {
    title: 'Material UI',
    icons: <SiMui style={{ marginLeft: 'auto', marginRight: 'auto' }} color={blue[800]} size={44} />,
  },
  {
    title: 'Vite',
    icons: <SiVite style={{ marginLeft: 'auto', marginRight: 'auto' }} color={yellow[600]} size={44} />,
  },
  {
    title: 'Vitest',
    icons: <SiVitest style={{ marginLeft: 'auto', marginRight: 'auto' }} color={green[600]} size={44} />,
  },
  {
    title: 'Supabase',
    icons: <SiSupabase style={{ marginLeft: 'auto', marginRight: 'auto' }} color="#3ECF8E" size={44} />,
  },
  {
    title: 'Firebase',
    icons: <IoLogoFirebase style={{ marginLeft: 'auto', marginRight: 'auto' }} color={orange[800]} size={44} />,
  },
  {
    title: 'Electron',
    icons: <SiElectron style={{ marginLeft: 'auto', marginRight: 'auto' }} color={teal[400]} size={44} />,
  },
  {
    title: 'Git',
    icons: <FaGitAlt style={{ marginLeft: 'auto', marginRight: 'auto' }} color={orange[900]} size={44} />,
  },
  {
    title: 'Linux',
    icons: <FcLinux style={{ marginLeft: 'auto', marginRight: 'auto' }} size={44} />,
  },
  {
    title: 'Postman',
    icons: <SiPostman style={{ marginLeft: 'auto', marginRight: 'auto' }} color={orange[700]} size={44} />,
  },
  {
    title: 'Java',
    icons: <FaJava style={{ marginLeft: 'auto', marginRight: 'auto' }} color="#E76F00" size={44} />,
  },
  {
    title: 'Spring Boot',
    icons: <SiSpringboot style={{ marginLeft: 'auto', marginRight: 'auto' }} color="#6DB33F" size={44} />,
  },
  {
    title: 'HTML5',
    icons: <IoLogoHtml5 style={{ marginLeft: 'auto', marginRight: 'auto' }} color={orange[800]} size={44} />,
  },
  {
    title: 'CSS3',
    icons: <FaCss3Alt style={{ marginLeft: 'auto', marginRight: 'auto' }} color={blue[600]} size={44} />,
  },
];
