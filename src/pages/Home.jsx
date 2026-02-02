import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const Home = () => {
  const [diaries, setDiaries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDiaries();
  }, []);

  const fetchDiaries = async () => {
    try {
      const response = await api.get('/diaries');
      setDiaries(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch diaries.');
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      try {
        await api.delete(`/diaries/${id}`);
        setDiaries(diaries.filter((diary) => diary.id !== id));
      } catch (err) {
        alert('Failed to delete entry');
      }
    }
  };

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container fluid>
      <h2 className="mb-4 text-center">My Diary Entries</h2>
      <Row>
        {diaries.length === 0 ? (
          <Col>
            <Alert variant="info" className="text-center">
              No entries found. Start writing your diary!
            </Alert>
          </Col>
        ) : (
          diaries.map((diary) => (
            <Col key={diary.id} md={6} lg={4} xl={3} xxl={2} className="mb-4">
              <Card className="h-100 shadow-sm text-start">
                <Card.Body>
                  <Card.Title>{diary.title}</Card.Title>
                  <Card.Subtitle className="mb-2 text-muted">{diary.date}</Card.Subtitle>
                  <Card.Text>
                    {diary.content.length > 100
                      ? diary.content.substring(0, 100) + '...'
                      : diary.content}
                  </Card.Text>
                </Card.Body>
                <Card.Footer className="bg-white border-top-0 d-flex justify-content-end gap-2">
                  <Button as={Link} to={`/edit/${diary.id}`} variant="warning" size="sm">
                    Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(diary.id)}>
                    Delete
                  </Button>
                </Card.Footer>
              </Card>
            </Col>
          ))
        )}
      </Row>
    </Container>
  );
};

export default Home;
