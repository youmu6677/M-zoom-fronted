<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-content">
        <div class="footer-section">
          <div class="footer-logo">
            <span class="logo-icon">🎬</span>
            <span class="logo-text">M-Zoom Anime</span>
          </div>
          <p class="footer-desc">
            最优质的动漫观看体验，实时更新番剧资讯，让追番更简单。
          </p>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">快速链接</h4>
          <ul class="footer-links">
            <li><router-link to="/">首页</router-link></li>
            <li><router-link to="/ranking">排行榜</router-link></li>
            <li><router-link to="/schedule">新番时间</router-link></li>
            <li><router-link to="/search">搜索</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">热门分类</h4>
          <ul class="footer-links">
            <li><router-link to="/category/热血">热血</router-link></li>
            <li><router-link to="/category/恋爱">恋爱</router-link></li>
            <li><router-link to="/category/奇幻">奇幻</router-link></li>
            <li><router-link to="/category/喜剧">喜剧</router-link></li>
          </ul>
        </div>

        <div class="footer-section">
          <h4 class="footer-title">关于我们</h4>
          <ul class="footer-links">
            <li><a href="#">使用条款</a></li>
            <li><a href="#">隐私政策</a></li>
            <li><a href="#">联系我们</a></li>
            <li><a href="#">帮助中心</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <p>&copy; 2024 M-Zoom Anime. All rights reserved.</p>
        <p>仅供学习交流使用，如有侵权请联系删除</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #0a0a14;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  margin-top: 64px;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 48px 24px 24px;
}

.footer-content {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 48px;
  margin-bottom: 32px;
}

.footer-section {
  display: flex;
  flex-direction: column;
}

.footer-logo {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.logo-icon {
  font-size: 28px;
}

.logo-text {
  font-size: 20px;
  font-weight: 700;
  color: #667eea;
}

.footer-desc {
  color: rgba(255, 255, 255, 0.6);
  font-size: 14px;
  line-height: 1.6;
}

.footer-title {
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 16px;
}

.footer-links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s;
}

.footer-links a:hover {
  color: #667eea;
}

.footer-bottom {
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  color: rgba(255, 255, 255, 0.4);
  font-size: 13px;
  line-height: 1.8;
}

@media (max-width: 768px) {
  .footer-content {
    grid-template-columns: 1fr 1fr;
    gap: 32px;
  }
}

@media (max-width: 480px) {
  .footer-content {
    grid-template-columns: 1fr;
  }
}
</style>
