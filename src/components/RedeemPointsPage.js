function RedeemPointsPage({ user, rewards, availableReward, onRedeem, onBack }) {
  return (
    <section>
      <button type="button" className="back-link" onClick={onBack}>‹ Back to account</button>
      <h1>Redeem points</h1>
      <p aria-live="polite"><strong>{user.points} points available</strong></p>

      {availableReward && (
        <p className="alert success" role="status">
          ${availableReward.discount} off saved for your next checkout.
        </p>
      )}

      <ul className="product-list rewards-list">
        {rewards.map((reward) => {
          const canAfford = user.points >= reward.points;
          let label = `Redeem ${reward.points} points`;
          if (availableReward?.id === reward.id) label = "Discount saved";
          else if (availableReward) label = "Use saved discount first";
          else if (!canAfford) label = "Not enough points";

          return (
            <li className="product-card" key={reward.id}>
              <div className="card-body">
                <h3>${reward.discount} off your order</h3>
                <p>{reward.points} points</p>
                <button
                  type="button"
                  className="choose-button"
                  disabled={Boolean(availableReward) || !canAfford}
                  onClick={() => onRedeem(reward)}
                >
                  {label}
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default RedeemPointsPage;
