import { Metadata } from 'next';
import NotFoundPanel from '@/components/NotFoundPanel';

export const metadata: Metadata = {
  title: "Not Found - OMDBv²",
};
const NotFoundPage = () => {
  return <NotFoundPanel />
}

export default NotFoundPage
