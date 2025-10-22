import { render, screen, fireEvent } from '@testing-library/react';
import PodcastMistakes from '../podcast-mistakes';

describe('PodcastMistakes', () => {
  it('renders the main heading', () => {
    render(<PodcastMistakes />);
    const heading = screen.getByRole('heading', { level: 1, name: /بودكاست أخطاء الإعلانات/i });
    expect(heading).toBeInTheDocument();
  });

  it('switches between tabs', () => {
    render(<PodcastMistakes />);
    const videosTab = screen.getByText(/الفيديوهات/i);
    fireEvent.click(videosTab);
    const videosHeading = screen.getByText(/فيديوهات الإعلانات المضحكة/i);
    expect(videosHeading).toBeInTheDocument();
  });

  it('toggles the audio player', () => {
    render(<PodcastMistakes />);
    const playButton = screen.getByRole('button', { name: /تشغيل البودكاست/i });
    fireEvent.click(playButton);
    const pauseButton = screen.getByRole('button', { name: /إيقاف البودكاست/i });
    expect(pauseButton).toBeInTheDocument();
  });
});
