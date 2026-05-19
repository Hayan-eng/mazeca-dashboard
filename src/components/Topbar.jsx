import { Card } from 'react-bootstrap';

function StatsCard({ title, value, icon, color = 'primary' }) {
  return (
    <Card className="text-center shadow-sm h-100">
      <Card.Body>
        <div className={`text-${color} mb-2`} style={{ fontSize: '2rem' }}>
          {icon}
        </div>
        <Card.Title>{title}</Card.Title>
        <Card.Text className="h3">{value}</Card.Text>
      </Card.Body>
    </Card>
  );
}

export default StatsCard;