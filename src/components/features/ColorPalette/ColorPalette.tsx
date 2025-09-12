'use client';

import React from 'react';

const ColorPalette: React.FC = () => {
  const colorCategories = [
    {
      name: 'Base',
      colors: [
        { name: '50', class: 'bg-base-50' },
        { name: '100', class: 'bg-base-100' },
        { name: 'white', class: 'bg-base-white' },
      ],
    },
    {
      name: 'Neutral',
      colors: [
        { name: '100', class: 'bg-neutral-100' },
        { name: '200', class: 'bg-neutral-200' },
        { name: '300', class: 'bg-neutral-300' },
        { name: '400', class: 'bg-neutral-400' },
        { name: '500', class: 'bg-neutral-500' },
        { name: '600', class: 'bg-neutral-600' },
        { name: '700', class: 'bg-neutral-700' },
        { name: '800', class: 'bg-neutral-800' },
        { name: '900', class: 'bg-neutral-900' },
      ],
    },
    {
      name: 'Brand Primary',
      colors: [
        { name: '50', class: 'bg-brand-primary-50' },
        { name: '100', class: 'bg-brand-primary-100' },
        { name: '200', class: 'bg-brand-primary-200' },
        { name: '300', class: 'bg-brand-primary-300' },
        { name: '400', class: 'bg-brand-primary-400' },
        { name: '500', class: 'bg-brand-primary-500' },
        { name: '600', class: 'bg-brand-primary-600' },
        { name: '700', class: 'bg-brand-primary-700' },
        { name: '800', class: 'bg-brand-primary-800' },
        { name: '900', class: 'bg-brand-primary-900' },
      ],
    },
    {
      name: 'Brand Secondary',
      colors: [
        { name: '50', class: 'bg-brand-secondary-50' },
        { name: '100', class: 'bg-brand-secondary-100' },
        { name: '200', class: 'bg-brand-secondary-200' },
        { name: '300', class: 'bg-brand-secondary-300' },
        { name: '400', class: 'bg-brand-secondary-400' },
        { name: '500', class: 'bg-brand-secondary-500' },
        { name: '600', class: 'bg-brand-secondary-600' },
        { name: '700', class: 'bg-brand-secondary-700' },
        { name: '800', class: 'bg-brand-secondary-800' },
        { name: '900', class: 'bg-brand-secondary-900' },
      ],
    },
    {
      name: 'Indigo',
      colors: [
        { name: '50', class: 'bg-indigo-50' },
        { name: '100', class: 'bg-indigo-100' },
        { name: '200', class: 'bg-indigo-200' },
        { name: '300', class: 'bg-indigo-300' },
        { name: '400', class: 'bg-indigo-400' },
        { name: '500', class: 'bg-indigo-500' },
        { name: '600', class: 'bg-indigo-600' },
        { name: '700', class: 'bg-indigo-700' },
        { name: '800', class: 'bg-indigo-800' },
        { name: '900', class: 'bg-indigo-900' },
      ],
    },
    {
      name: 'Red',
      colors: [
        { name: '100', class: 'bg-red-100' },
        { name: '200', class: 'bg-red-200' },
        { name: '300', class: 'bg-red-300' },
        { name: '400', class: 'bg-red-400' },
        { name: '500', class: 'bg-red-500' },
        { name: '600', class: 'bg-red-600' },
        { name: '700', class: 'bg-red-700' },
        { name: '800', class: 'bg-red-800' },
        { name: '900', class: 'bg-red-900' },
      ],
    },
    {
      name: 'Yellow',
      colors: [
        { name: '100', class: 'bg-yellow-100' },
        { name: '200', class: 'bg-yellow-200' },
        { name: '300', class: 'bg-yellow-300' },
        { name: '400', class: 'bg-yellow-400' },
        { name: '500', class: 'bg-yellow-500' },
        { name: '600', class: 'bg-yellow-600' },
        { name: '700', class: 'bg-yellow-700' },
        { name: '800', class: 'bg-yellow-800' },
        { name: '900', class: 'bg-yellow-900' },
      ],
    },
    {
      name: 'Green',
      colors: [
        { name: '100', class: 'bg-green-100' },
        { name: '200', class: 'bg-green-200' },
        { name: '300', class: 'bg-green-300' },
        { name: '400', class: 'bg-green-400' },
        { name: '500', class: 'bg-green-500' },
        { name: '600', class: 'bg-green-600' },
        { name: '700', class: 'bg-green-700' },
        { name: '800', class: 'bg-green-800' },
        { name: '900', class: 'bg-green-900' },
      ],
    },
    {
      name: 'Blue',
      colors: [
        { name: '100', class: 'bg-blue-100' },
        { name: '200', class: 'bg-blue-200' },
        { name: '300', class: 'bg-blue-300' },
        { name: '400', class: 'bg-blue-400' },
        { name: '500', class: 'bg-blue-500' },
        { name: '600', class: 'bg-blue-600' },
        { name: '700', class: 'bg-blue-700' },
        { name: '800', class: 'bg-blue-800' },
        { name: '900', class: 'bg-blue-900' },
      ],
    },
    {
      name: 'Purple',
      colors: [
        { name: '100', class: 'bg-purple-100' },
        { name: '200', class: 'bg-purple-200' },
        { name: '300', class: 'bg-purple-300' },
        { name: '400', class: 'bg-purple-400' },
        { name: '500', class: 'bg-purple-500' },
        { name: '600', class: 'bg-purple-600' },
        { name: '700', class: 'bg-purple-700' },
        { name: '800', class: 'bg-purple-800' },
        { name: '900', class: 'bg-purple-900' },
      ],
    },
    {
      name: 'Transparent',
      colors: [
        { name: '12', class: 'bg-transparent-12' },
        { name: '16', class: 'bg-transparent-16' },
        { name: '20', class: 'bg-transparent-20' },
        { name: '24', class: 'bg-transparent-24' },
        { name: '32', class: 'bg-transparent-32' },
      ],
    },
  ];

  const semanticCategories = [
    {
      name: 'Primary Colors',
      colors: [
        { name: 'primary', class: 'bg-primary' },
        { name: 'secondary', class: 'bg-secondary' },
        { name: 'tertiary', class: 'bg-tertiary' },
        { name: 'white', class: 'bg-white' },
      ],
    },
    {
      name: 'Semantic Colors',
      colors: [
        { name: 'info', class: 'bg-info' },
        { name: 'warning', class: 'bg-warning' },
        { name: 'success', class: 'bg-success' },
        { name: 'danger', class: 'bg-danger' },
        { name: 'disabled', class: 'bg-disabled' },
      ],
    },
    {
      name: 'Background Colors',
      colors: [
        { name: 'primary', class: 'bg-bg-primary' },
        { name: 'secondary', class: 'bg-bg-secondary' },
        { name: 'tertiary', class: 'bg-bg-tertiary' },
        { name: 'info', class: 'bg-bg-info' },
        { name: 'warning', class: 'bg-bg-warning' },
        { name: 'success', class: 'bg-bg-success' },
        { name: 'danger', class: 'bg-bg-danger' },
        { name: 'brand', class: 'bg-bg-brand' },
      ],
    },
    {
      name: 'Brand Colors',
      colors: [
        { name: 'brand', class: 'bg-brand' },
        { name: 'brand-light', class: 'bg-brand-light' },
        { name: 'brand-dark', class: 'bg-brand-dark' },
      ],
    },
    {
      name: 'Interactive Text ',
      colors: [
        { name: 'primary', class: 'bg-text-interactive-primary' },
        {
          name: 'primary-hovered',
          class: 'bg-text-interactive-primary-hovered',
        },
        {
          name: 'primary-pressed',
          class: 'bg-text-interactive-primary-pressed',
        },
        { name: 'secondary', class: 'bg-text-interactive-secondary' },
        { name: 'selected', class: 'bg-text-interactive-selected' },
        { name: 'visited', class: 'bg-text-interactive-visited' },
        { name: 'inverse', class: 'bg-text-interactive-inverse' },
      ],
    },
    {
      name: 'Interactive Background ',
      colors: [
        { name: 'primary', class: 'bg-bg-interactive-primary' },
        { name: 'primary-hovered', class: 'bg-bg-interactive-primary-hovered' },
        { name: 'primary-pressed', class: 'bg-bg-interactive-primary-pressed' },
        { name: 'secondary', class: 'bg-bg-interactive-secondary' },
        { name: 'selected', class: 'bg-bg-interactive-selected' },
        { name: 'danger', class: 'bg-bg-interactive-danger' },
      ],
    },
    {
      name: 'Icon Colors ',
      colors: [
        { name: 'primary', class: 'bg-icon-primary' },
        { name: 'secondary', class: 'bg-icon-secondary' },
        { name: 'info', class: 'bg-icon-info' },
        { name: 'warning', class: 'bg-text-warning' },
        { name: 'success', class: 'bg-text-success' },
        { name: 'danger', class: 'bg-text-danger' },
        { name: 'brand', class: 'bg-icon-brand' },
      ],
    },
    {
      name: 'Border Colors',
      colors: [
        { name: 'primary', class: 'bg-border-primary' },
        { name: 'secondary', class: 'bg-border-secondary' },
        { name: 'focus-ring', class: 'bg-border-focus-ring' },
        { name: 'info', class: 'bg-border-info' },
        { name: 'warning', class: 'bg-border-warning' },
        { name: 'success', class: 'bg-border-success' },
        { name: 'danger', class: 'bg-border-danger' },
      ],
    },
    {
      name: 'Shadow Colors',
      colors: [
        { name: 'cast', class: 'bg-shadow-cast' },
        { name: 'cast-strong', class: 'bg-shadow-cast-strong' },
        { name: 'core', class: 'bg-shadow-core' },
        { name: 'core-medium', class: 'bg-shadow-core-medium' },
        { name: 'core-strong', class: 'bg-shadow-core-strong' },
      ],
    },
  ];

  return (
    <div className="p-8 space-y-12  bg-indigo-50 min-h-screen">
      <h1 className="text-3xl font-bold text-primary mb-8">
        FacePilot 컬러 팔레트
      </h1>

      {/* Primitive Colors */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-primary border-b border-primary pb-2">
          Primitive Colors
        </h2>
        {colorCategories.map(category => (
          <div key={category.name} className="space-y-4">
            <h3 className="text-xl font-semibold text-secondary ">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-4">
              {category.colors.map(color => (
                <div
                  key={color.name}
                  className="flex flex-col items-center space-y-2"
                >
                  <div
                    className={`w-16 h-16 rounded-lg border border-primary  ${color.class}`}
                  />
                  <span className="text-sm font-medium text-tertiary ">
                    {color.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Semantic Colors */}
      <div className="space-y-8">
        <h2 className="text-2xl font-bold text-text-primary  border-b border-primary  pb-2">
          Semantic Colors
        </h2>
        {semanticCategories.map(category => (
          <div key={category.name} className="space-y-4">
            <h3 className="text-xl font-semibold text-secondary ">
              {category.name}
            </h3>
            <div className="flex flex-wrap gap-4">
              {category.colors.map(color => (
                <div
                  key={color.name}
                  className="flex flex-col items-center space-y-2"
                >
                  <div
                    className={`w-16 h-16 rounded-lg border border-primary  ${color.class}`}
                  />
                  <span className="text-sm font-medium text-tertiary ">
                    {color.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorPalette;
