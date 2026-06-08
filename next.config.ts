import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./i18n/request.ts');

const nextConfig = {
  allowedDevOrigins: ['127.0.0.1', '192.168.0.84'],
};

export default withNextIntl(nextConfig);
