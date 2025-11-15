// src/PersonList.js
import React from 'react';
import axios from 'axios';
import { Container, Table, Spinner, Alert } from 'react-bootstrap';

class PersonList extends React.Component {
  state = {
    persons: [],
    loading: true,
    error: null,
  };

  // Component Lifecycle Callback
  componentDidMount() {
    axios
      .get('https://randomuser.me/api/?results=10')
      .then((res) => {
        console.log(res.data);
        const persons = res.data.results;
        this.setState({ persons, loading: false });
      })
      .catch((err) => {
        console.error(err);
        this.setState({
          error: 'Failed to load users. Please try again.',
          loading: false,
        });
      });
  }

  render() {
    const { persons, loading, error } = this.state;

    return (
      <Container className="mt-4">
        <h1 className="mb-4 text-center">Random Users (Axios Example)</h1>

        {loading && (
          <div className="d-flex justify-content-center">
            <Spinner animation="border" role="status">
              <span className="visually-hidden">Loading...</span>
            </Spinner>
          </div>
        )}

        {error && <Alert variant="danger">{error}</Alert>}

        {!loading && !error && (
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>#</th>
                <th>Avatar</th>
                <th>Full Name</th>
                <th>Email</th>
                <th>Country</th>
              </tr>
            </thead>
            <tbody>
              {persons.map((person, index) => (
                <tr key={person.login.uuid}>
                  <td>{index + 1}</td>
                  <td>
                    <img
                      src={person.picture.thumbnail}
                      alt="avatar"
                      style={{ borderRadius: '50%' }}
                    />
                  </td>
                  <td>
                    {person.name.title} {person.name.first} {person.name.last}
                  </td>
                  <td>{person.email}</td>
                  <td>{person.location.country}</td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </Container>
    );
  }
}

export default PersonList;
