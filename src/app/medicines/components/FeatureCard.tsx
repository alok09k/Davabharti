'use client';

import { Disclosure } from '@headlessui/react';
import { ChevronDownIcon } from '@heroicons/react/20/solid';

interface FeatureCardProps {
  heading: string;
  content: string | string[]; // string for text, string[] for bullet points
  defaultOpen?: boolean; // optional prop to control initial open state
}

export default function FeatureCard({
  heading,
  content,
  defaultOpen = false, // open by default
}: FeatureCardProps) {
  return (
    <section className="mt-8 w-full max-w-3xl mx-auto border-t border-gray-200 pt-6">
      <Disclosure defaultOpen={defaultOpen}>
        {({ open }) => (
          <>
            <Disclosure.Button className="flex w-full justify-between items-center text-lg font-semibold text-gray-900">
              {heading}
              <ChevronDownIcon
                className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${
                  open ? 'rotate-180' : ''
                }`}
              />
            </Disclosure.Button>

            <Disclosure.Panel className="mt-4 text-gray-700 text-sm">
              {Array.isArray(content) ? (
                <ul className="list-disc pl-5 space-y-1 marker:text-gray-300">
                  {content.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{content}</p>
              )}
            </Disclosure.Panel>
          </>
        )}
      </Disclosure>
    </section>
  );
}
