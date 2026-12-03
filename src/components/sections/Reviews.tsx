import ReviewsCarousel from "../ReviewsCarousel";

// Only verified reviews go here (name, city, rating and source). Until the guest's name/city and
// the review's source are confirmed, those two fields stay as clear placeholders.
const reviews = [
  {
    lead: "Fantastic experience at this hotel.",
    body: [
      "The scenery is just stunning and we loved eating at the cafe in front of incredible views!",
      "Note there is no alcohol there, but was honestly great to detox after partying in Delhi and Jaipur.",
      "The service was also super attentive and helpful. Would recommend to anyone looking to visit Kerala!",
    ],
    rating: 5,
    by: "Guest feedback",
    source: "Source to be verified",
  },
  {
    lead: "Overall, a very pleasant and memorable stay.",
    body: [
      "A well-deserved 5/5 rating! Highly recommended for anyone looking for a relaxing luxury getaway in Munnar.",
    ],
    rating: 5,
    by: "Guest feedback",
    source: "Source to be verified",
  },
  // Placeholder reviews below — swap in real guest quotes once they're confirmed.
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 4,
    by: "[Guest name, city]",
    source: "[Source]",
  },
  {
    lead: "[Review headline goes here]",
    body: [
      "[Placeholder body copy. Replace with the guest's actual review text once it's confirmed.]",
    ],
    rating: 5,
    by: "[Guest name, city]",
    source: "[Source]",
  },
];

const publishedReviews = reviews.slice(0, 2);

export default function Reviews() {
  return (
    <section id="reviews" className="reviews dark" aria-labelledby="reviews-title">
      <div className="wrap reviews__inner">
        <p className="eyebrow eyebrow--gold">Chapter IX · Travellers&apos; tales</p>
        <h2 id="reviews-title" className="h2 reviews__story-title">Stories brought back</h2>
        <p className="reviews__story-intro">Notes from guests who have already followed the road into the hills.</p>
        <ReviewsCarousel reviews={publishedReviews} />
      </div>
    </section>
  );
}
