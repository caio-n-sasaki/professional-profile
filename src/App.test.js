import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

test('renders the profile in Portuguese and switches to English', async () => {
  render(<App />);

  expect(screen.getByRole('img', { name: 'Caio Sasaki' })).toHaveAttribute(
    'src',
    `${process.env.PUBLIC_URL}/caio-sasaki-profile.jpg`
  );
  expect(screen.getByRole('heading', { name: /Desenvolvedor.*\.NET/i })).toBeInTheDocument();
  expect(document.body).toHaveTextContent(/desenvolvedor \.NET com mais de 5 anos.*aplicações desktop e soluções backend/i);
  expect(screen.getByRole('link', { name: 'Áreas de atuação' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Áreas de atuação' })).toBeInTheDocument();
  expect(screen.getByText(/Engenheiro de Aplicativos em Computação/i)).toBeInTheDocument();
  expect(screen.getByText('Brasileiro · localizado no Brasil')).toBeInTheDocument();
  expect(document.body).toHaveTextContent(/conversando diretamente com clientes.*requisitos/i);
  expect(document.body).toHaveTextContent(/bugs.*reportados pelos clientes.*identificados durante os testes.*Qualidade validava as alterações/i);
  expect(document.body).toHaveTextContent(/vagas de Qualidade de Software e Análise de Dados/i);
  expect(document.body).toHaveTextContent(/análise de dados, relatórios e visualização de informações/i);
  expect(screen.getByText('Disponível para mudança')).toBeInTheDocument();
  expect(screen.getByText('Início imediato')).toBeInTheDocument();
  expect(screen.queryByText(/visa sponsorship/i)).not.toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Baixar currículo ATS/i })).toHaveAttribute('href', 'cv-caio-sasaki-ats-pt.docx');
  expect(screen.getByRole('link', { name: /Celular \/ WhatsApp: \+55 \(35\) 98812-5922/i })).toHaveAttribute('href', 'https://wa.me/5535988125922');
  expect(screen.getByRole('link', { name: 'Ver estatísticas públicas de visitas' })).toHaveAttribute(
    'href',
    'https://visitorbadge.io/status?path=https%3A%2F%2Fcaio-n-sasaki.github.io%2Fprofessional-profile%2F'
  );
  expect(screen.getByRole('link', { name: 'Ver estatísticas públicas de visitas' }).querySelector('img')).toHaveAttribute(
    'src',
    'https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fcaio-n-sasaki.github.io%2Fprofessional-profile%2F&label=visitas&labelColor=%23343a35&countColor=%2375a878&style=flat'
  );
  expect(screen.getByRole('link', { name: 'Ver estatísticas públicas de visitas' }).querySelector('img')).toHaveAttribute(
    'referrerPolicy',
    'no-referrer'
  );

  await userEvent.click(screen.getByRole('button', { name: 'EN' }));

  expect(screen.getByRole('heading', { name: /\.NET.*Developer/i })).toBeInTheDocument();
  expect(document.body).toHaveTextContent(/\.NET developer with 5\+ years of experience building desktop applications and backend solutions/i);
  expect(document.body).toHaveTextContent(/speaking directly with customers.*requirements/i);
  expect(document.body).toHaveTextContent(/QA team logged change requests and bugs.*reported by customers.*found during testing.*validated the implemented changes/i);
  expect(document.body).toHaveTextContent(/opportunities in Software Quality and Data Analysis/i);
  expect(document.body).toHaveTextContent(/data analysis, reporting, and information visualization/i);
  expect(screen.getByRole('link', { name: 'Focus areas' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Areas of focus' })).toBeInTheDocument();
  expect(screen.getByText(/Computer Applications Engineer/i)).toBeInTheDocument();
  expect(screen.getByText('Brazilian · based in Brazil')).toBeInTheDocument();
  expect(screen.getByText('Open to relocation')).toBeInTheDocument();
  expect(screen.getByText('Available immediately')).toBeInTheDocument();
  expect(screen.getByText(/International roles require visa sponsorship \/ a work permit/)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /Phone \/ WhatsApp: \+55 \(35\) 98812-5922/i })).toHaveAttribute('href', 'https://wa.me/5535988125922');
  expect(screen.getByRole('link', { name: /Download ATS-friendly resume/i })).toHaveAttribute('href', 'cv-caio-sasaki-ats-en.docx');
  expect(screen.getByRole('link', { name: 'View public visitor statistics' }).querySelector('img')).toHaveAttribute(
    'src',
    'https://api.visitorbadge.io/api/visitors?path=https%3A%2F%2Fcaio-n-sasaki.github.io%2Fprofessional-profile%2F&label=visitas&labelColor=%23343a35&countColor=%2375a878&style=flat'
  );
});

test('links each featured employer to its website', () => {
  render(<App />);

  expect(screen.getByRole('link', { name: /SiDi/ })).toHaveAttribute('href', 'https://www.sidi.org.br/pt-br/');
  expect(screen.getByRole('link', { name: /EyeConnect/ })).toHaveAttribute('href', 'https://app.eyeconnect.com.br/');
  expect(screen.getByRole('link', { name: 'Honeywell' })).toHaveAttribute('href', 'https://www.honeywell.com/br/pt');
  expect(screen.getByRole('link', { name: /Intelliware Solutions/ })).toHaveAttribute('href', 'https://www.iws.com.br/');
  expect(screen.getByRole('link', { name: /Aurecas Desenvolvimento de Games/ })).toHaveAttribute('href', 'https://www.aurecas.com/');
  expect(screen.getByRole('link', { name: /Futebol de Robôs Autônomos/ })).toHaveAttribute(
    'href',
    'https://international.unifei.edu.br/extension/competition-projects/robok/'
  );
});

test('shows the MultiControl video and explains its MCF foundation', () => {
  render(<App />);

  expect(screen.getByText(
    'A funcionalidade utiliza como base o MCF (Multi Connectivity Framework), que viabiliza a comunicação entre dispositivos Samsung.'
  )).toBeInTheDocument();
  expect(screen.getByText(/lançada no Samsung Unpacked de 2023/i)).toBeInTheDocument();
  expect(screen.getByTitle('Demonstração do Samsung MultiControl')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/F4p6RWMUgKs?start=26&rel=0'
  );
  expect(screen.getByTitle('Vídeo promocional de Brutal Battle Berries')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/7TtwRnAN9CQ?rel=0'
  );
  expect(screen.getByTitle('Vídeo da equipe Robok UNIFEI')).toHaveAttribute(
    'src',
    'https://www.youtube-nocookie.com/embed/KKPaxSwrz8M?rel=0'
  );
});

test('clarifies C# with the Windows frameworks and emphasizes technical keywords', () => {
  const { container } = render(<App />);

  expect(container).toHaveTextContent(
    'C# como linguagem de programação e .NET com UWP, WPF e WinUI 3'
  );
  expect(container.querySelector('.keyword-highlight')).toBeInTheDocument();
  expect(screen.queryByText('Docker', { exact: true })).not.toBeInTheDocument();
});

test('identifies SiDi as a Samsung development institute and shows its apps', () => {
  const { container } = render(<App />);

  expect(container).toHaveTextContent(/instituto de desenvolvimento de software da Samsung/i);
  expect(Array.from(container.querySelectorAll('.samsung-app img')).map((image) => image.getAttribute('src'))).toEqual([
    `${process.env.PUBLIC_URL}/samsung-pass.png`,
    `${process.env.PUBLIC_URL}/samsung-gallery.png`,
    `${process.env.PUBLIC_URL}/galaxy-book-experience.png`,
  ]);
});

test('highlights C# focus, manual QA, AI tools, and availability for new roles', () => {
  const { container } = render(<App />);

  expect(container).toHaveTextContent('Estou aberto a novas oportunidades de trabalho, networking e novos desafios.');
  expect(container).toHaveTextContent('Usei TDD (Test-Driven Development) como abordagem de desenvolvimento, realizei testes manuais para validar funcionalidades');
  expect(container).toHaveTextContent('Claude Code intensamente');
  expect(container).toHaveTextContent('atualmente, uso Copilot Fusion');
});

test('describes Honeywell connectivity, RFID access control, and repair portal APIs', () => {
  const { container } = render(<App />);

  expect(container).toHaveTextContent('aplicações Android e desktop com Java');
  expect(Array.from(container.querySelectorAll('.keyword-highlight')).map((element) => element.textContent.toLowerCase())).toContain('android e desktop');
  expect(container).toHaveTextContent('Grupo Fiat FCA e a Nissan');
  expect(container).toHaveTextContent('Bluetooth, comunicação serial e TCP/IP');
  expect(container).toHaveTextContent('Participei da integração de uma biblioteca proprietária do Honeywell Voice com Python');
  expect(container).toHaveTextContent('antes realizado apenas com coletor de dados; essa integração reduziu o tempo por execução de 12 para 5 minutos');
  expect(container).toHaveTextContent('cada etiqueta do rolo recebia um QR Code e o EPC ID (Electronic Product Code)');
  expect(container).toHaveTextContent('usando um leitor Honeywell IF1. Essa melhoria economizou 8 horas por semana');
  expect(container).toHaveTextContent('tags RFID Gen2 eram fixadas nos EPIs e lidas por leitores Honeywell IF1');
  expect(container).toHaveTextContent('frontend em Vue.js e no backend em .NET. Usei Swagger para definir rotas REST');
  expect(container).toHaveTextContent('picking, packing e expedição de pedidos do warehouse');
  expect(screen.getAllByRole('link', { name: 'Honeywell IF1' }).map((link) => link.getAttribute('href'))).toEqual([
    'https://automation.honeywell.com/br/pt/products/productivity-solutions/mobile-computers/rfid/readers/if1c-rfid-reader',
    'https://automation.honeywell.com/br/pt/products/productivity-solutions/mobile-computers/rfid/readers/if1c-rfid-reader',
  ]);
  expect(container.querySelector('.honeywell-if1-figure')).not.toBeInTheDocument();
  expect(Array.from(container.querySelectorAll('.keyword-highlight')).map((element) => element.textContent.toLowerCase())).toContain('áreas restritas');
  expect(Array.from(container.querySelectorAll('.keyword-highlight'))
    .map((element) => element.textContent.toLowerCase())
    .filter((text) => text === 'rest')).toEqual(['rest']);
});
