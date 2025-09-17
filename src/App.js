import React from 'react';
import { useSelector } from 'react-redux';
import { Card, Container, Row, Col } from 'react-bootstrap';

function App() {
  const employees = useSelector((state) => state.employees);

  return (
    <Container className="mt-4">
      <Row>
        {employees.map((emp) => (
          <Col key={emp.id} sm={4} className="mb-4">
            <Card>
              <Card.Body>
                <Card.Title>{emp.name}</Card.Title>
                <Card.Subtitle className="mb-2 text-muted">{emp.role}</Card.Subtitle>
                <Card.Text>Salary: ₹{emp.salary}</Card.Text>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default App;
