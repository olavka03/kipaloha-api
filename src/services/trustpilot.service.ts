import { TRUSTPILOT_BUID } from '@config/env';
import { trustpilotHttpClient } from '@http-clients';

export async function getTrustpilotReviews(
  language: string,
  page: number,
  perPage: number,
) {
  const { data } = await trustpilotHttpClient.get(
    `business-units/${TRUSTPILOT_BUID}/reviews`,
    {
      params: {
        perPage,
        page,
        language,
      },
    },
  );

  const hasNextPage = data.links.some(
    (link: { rel: string }) => link.rel === 'next-page',
  );
  const hasPrevPage = data.links.some(
    (link: { rel: string }) => link.rel === 'prev-page',
  );

  const reviews = data.reviews.map(
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-ignore
    ({ id, stars, title, text, language, isVerified, status, consumer }) => ({
      id,
      stars,
      title,
      text,
      language,
      isVerified,
      status,
      author: {
        id: consumer.id,
        name: consumer.displayName,
      },
    }),
  );

  return { reviews, pagination: { hasNextPage, hasPrevPage } };
}

export async function getTrustpilotReviewsSummary() {
  const { data } = await trustpilotHttpClient.get(
    `business-units/${TRUSTPILOT_BUID}`,
  );

  const { score, numberOfReviews } = data;

  return {
    numberOfReviews: numberOfReviews.total,
    score: score.stars,
  };
}
