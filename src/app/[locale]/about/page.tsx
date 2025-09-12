'use client';

import { useTranslations } from 'next-intl';

export default function AboutPage() {
  const t = useTranslations('about');

  return (
    <div className="p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            👤 {t('title')}
          </h1>
          <p className="text-lg text-gray-600">{t('description')}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('introduction')}
          </h2>
          <div className="prose prose-lg max-w-none">
            <p className="text-gray-700 mb-4">{t('introText1')}</p>
            <p className="text-gray-700 mb-4">{t('introText2')}</p>
            <p className="text-gray-700">{t('introText3')}</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              🛠️ {t('techStack')}
            </h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-800">{t('frontend')}</h4>
                <p className="text-gray-600">
                  React, Next.js, TypeScript, Tailwind CSS
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{t('backend')}</h4>
                <p className="text-gray-600">Node.js, Express, Prisma</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{t('database')}</h4>
                <p className="text-gray-600">PostgreSQL, MongoDB</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{t('tools')}</h4>
                <p className="text-gray-600">Git, Docker, Vercel</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
              🎯 {t('interests')}
            </h3>
            <div className="space-y-3">
              <div>
                <h4 className="font-semibold text-gray-800">{t('webDev')}</h4>
                <p className="text-gray-600">{t('webDevDesc')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{t('uiux')}</h4>
                <p className="text-gray-600">{t('uiuxDesc')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">
                  {t('performance')}
                </h4>
                <p className="text-gray-600">{t('performanceDesc')}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800">{t('newTech')}</h4>
                <p className="text-gray-600">{t('newTechDesc')}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            {t('contact')}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                📧 {t('email')}
              </h3>
              <p className="text-gray-600">contact@example.com</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                🐙 {t('github')}
              </h3>
              <a
                href="https://github.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                github.com/yourusername
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                💼 {t('linkedin')}
              </h3>
              <a
                href="https://linkedin.com/in/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                linkedin.com/in/yourusername
              </a>
            </div>
            <div>
              <h3 className="font-semibold text-gray-800 mb-2">
                🐦 {t('twitter')}
              </h3>
              <a
                href="https://twitter.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                @yourusername
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
