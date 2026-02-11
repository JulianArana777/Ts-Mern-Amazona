import { Carousel, Col, Row } from 'react-bootstrap'

import { Helmet } from 'react-helmet-async'

import LoadingBox from '../components/LoadingBox'
import MessageBox from '../components/MessageBox'
import type { ApiError } from '../types/ApiError'
import { getError } from '../shared/utils'
import ProductItem from '../components/ProductItem'
import { type Product } from '../types/Product'
import { useProductsQuery } from '../services/productServices'
import { Link } from 'react-router-dom'

function HomePage() {
  const { data, isLoading, error } = useProductsQuery()

  return (
    <div>
      <Helmet>
        <title>Amazona</title>
      </Helmet>
      {isLoading ? (
        <LoadingBox />
      ) : error ? (
        <MessageBox variant="danger">
          {getError(error as unknown as ApiError)}
        </MessageBox>
      ) : (
        <>
          <Carousel>
            {data!.featuredProducts.map((product) => (
              <Carousel.Item key={product._id}>
                <Link to={`/product/${product.slug}`}>
                  <img src={product.banner} alt={product.name} />
                </Link>
              </Carousel.Item>
            ))}
          </Carousel>

          <h1>Latest Products 1</h1>
          <div className="products">
            <Row>
              {data!.latestProducts.map((product: Product) => (
                <Col key={product.slug} sm={6} md={4} lg={3} className="mb-3">
                  <ProductItem product={product}></ProductItem>
                </Col>
              ))}
            </Row>
          </div>
        </>
      )}
    </div>
  )
}
export default HomePage
